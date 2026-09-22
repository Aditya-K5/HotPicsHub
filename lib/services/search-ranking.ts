import { normalizeSearchTerm } from '@/lib/normalize'
import type { RecommendationProfile } from '@/lib/recommendation/types'

/** Searchable metadata for one image. Hidden tag data never leaves the server. */
export interface SearchRankingDocument<T> {
  value: T
  id: string
  title: string
  description: string
  categoryId: string | null
  categoryName: string
  modelId: string | null
  modelName: string
  tagIds: string[]
  tagNames: string[]
  favoritesCount: number
  views: number
  createdAt: string
}

export interface RankedSearchResult<T> {
  value: T
  score: number
}

export type SearchSuggestionSource = 'title' | 'tag' | 'model' | 'category'

export interface SearchSuggestionCandidate {
  label: string
  source: SearchSuggestionSource
  popularity?: number
  createdAt?: string | null
}

const DAY_MS = 86_400_000

function searchable(value: string): string {
  return normalizeSearchTerm(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
}

function words(value: string): string[] {
  return searchable(value).split(/[^a-z0-9]+/).filter(Boolean)
}

/** Small bounded edit distance for typo tolerance; search strings are short. */
function editDistance(left: string, right: string): number {
  if (left === right) return 0
  if (!left.length) return right.length
  if (!right.length) return left.length

  let previous = Array.from({ length: right.length + 1 }, (_, index) => index)
  for (let i = 1; i <= left.length; i += 1) {
    const current = [i]
    for (let j = 1; j <= right.length; j += 1) {
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1)
      )
    }
    previous = current
  }
  return previous[right.length]
}

function fuzzySimilarity(query: string, candidate: string): number {
  if (query.length < 3 || candidate.length < 3) return 0
  const distance = editDistance(query, candidate)
  const allowed = query.length >= 7 ? 2 : 1
  if (distance > allowed) return 0
  return 1 - distance / Math.max(query.length, candidate.length)
}

function bestTokenSimilarity(term: string, fields: string[]): number {
  let best = 0
  for (const field of fields) {
    for (const candidate of words(field)) {
      best = Math.max(best, fuzzySimilarity(term, candidate))
    }
  }
  return best
}

function affinity(profile: RecommendationProfile | null | undefined, map: keyof Pick<RecommendationProfile, 'categories' | 'models' | 'tags' | 'short_term_tags'>, id: string | null): number {
  if (!profile || !id) return 0
  const value = Number(profile[map]?.[id] ?? 0)
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0
}

function scoreDocument<T>(
  document: SearchRankingDocument<T>,
  phrase: string,
  terms: string[],
  profile?: RecommendationProfile | null,
  now = Date.now()
): number {
  const title = searchable(document.title)
  const description = searchable(document.description)
  const category = searchable(document.categoryName)
  const model = searchable(document.modelName)
  const tags = document.tagNames.map(searchable)
  const allFields = [title, description, category, model, ...tags]

  let relevance = 0
  if (title === phrase) relevance += 1_200
  else if (title.startsWith(phrase)) relevance += 700
  else if (title.includes(phrase)) relevance += 450

  if (tags.some((tag) => tag === phrase)) relevance += 600
  else if (tags.some((tag) => tag.startsWith(phrase))) relevance += 360
  else if (tags.some((tag) => tag.includes(phrase))) relevance += 220

  if (model === phrase) relevance += 550
  else if (model.startsWith(phrase)) relevance += 330
  else if (model.includes(phrase)) relevance += 200

  if (category === phrase) relevance += 450
  else if (category.startsWith(phrase)) relevance += 260
  else if (category.includes(phrase)) relevance += 150

  if (description.includes(phrase)) relevance += 90

  let coveredTerms = 0
  for (const term of terms) {
    let matched = false
    const titleWords = words(title)
    if (titleWords.includes(term)) { relevance += 150; matched = true }
    else if (titleWords.some((word) => word.startsWith(term))) { relevance += 100; matched = true }
    else if (title.includes(term)) { relevance += 70; matched = true }

    if (tags.some((tag) => words(tag).includes(term))) { relevance += 120; matched = true }
    else if (tags.some((tag) => tag.includes(term))) { relevance += 75; matched = true }

    if (words(model).includes(term)) { relevance += 110; matched = true }
    else if (model.includes(term)) { relevance += 65; matched = true }

    if (words(category).includes(term)) { relevance += 90; matched = true }
    else if (category.includes(term)) { relevance += 50; matched = true }

    if (description.includes(term)) { relevance += 30; matched = true }

    if (!matched) {
      const similarity = bestTokenSimilarity(term, allFields)
      if (similarity > 0) {
        relevance += Math.round(55 * similarity)
        matched = true
      }
    }

    if (matched) coveredTerms += 1
  }

  if (coveredTerms === terms.length) relevance += 180
  else if (coveredTerms > 0) relevance += Math.round(60 * (coveredTerms / terms.length))

  // Candidate discovery deliberately over-fetches for typo tolerance. Discard
  // broad seed matches that have no meaningful relationship to the query.
  if (relevance === 0) return 0

  const popularity = Math.min(
    90,
    Math.log1p(Math.max(0, document.favoritesCount)) * 14 +
      Math.log1p(Math.max(0, document.views)) * 5
  )
  const ageMs = Math.max(0, now - new Date(document.createdAt).getTime())
  const freshness = Number.isFinite(ageMs) ? 55 * Math.exp(-ageMs / (45 * DAY_MS)) : 0

  const tagAffinity = document.tagIds.reduce((best, tagId) => Math.max(
    best,
    affinity(profile, 'tags', tagId) * 28 + affinity(profile, 'short_term_tags', tagId) * 22
  ), 0)
  const personalization = Math.min(
    100,
    affinity(profile, 'models', document.modelId) * 45 +
      affinity(profile, 'categories', document.categoryId) * 30 +
      tagAffinity
  )

  return relevance + popularity + freshness + personalization
}

/** Deterministic ranking: relevance dominates, then quality/freshness/affinity. */
export function rankSearchDocuments<T>(
  documents: SearchRankingDocument<T>[],
  rawQuery: string,
  profile?: RecommendationProfile | null,
  now = Date.now()
): RankedSearchResult<T>[] {
  const phrase = searchable(rawQuery)
  const terms = Array.from(new Set(words(phrase))).slice(0, 8)
  if (!phrase || terms.length === 0) return []

  return documents
    .map((document) => ({
      value: document.value,
      id: document.id,
      createdAt: document.createdAt,
      score: scoreDocument(document, phrase, terms, profile, now),
    }))
    .filter((result) => result.score > 0)
    .sort((left, right) =>
      right.score - left.score ||
      new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime() ||
      left.id.localeCompare(right.id)
    )
    .map(({ value, score }) => ({ value, score }))
}

function scoreSuggestion(candidate: SearchSuggestionCandidate, query: string, now: number): number {
  const label = searchable(candidate.label)
  if (!label) return 0

  let relevance = 0
  if (label === query) relevance = 1_000
  else if (label.startsWith(query)) relevance = 650
  else if (label.includes(query)) relevance = 420
  else {
    const queryTerms = words(query)
    const labelWords = words(label)
    const matches = queryTerms.filter((term) =>
      labelWords.some((word) => word.startsWith(term) || fuzzySimilarity(term, word) > 0)
    ).length
    if (matches === 0) return 0
    relevance = 180 * (matches / queryTerms.length)
  }

  const sourceBoost: Record<SearchSuggestionSource, number> = {
    model: 55,
    category: 45,
    tag: 35,
    title: 20,
  }
  const popularity = Math.min(60, Math.log1p(Math.max(0, candidate.popularity ?? 0)) * 8)
  const ageMs = candidate.createdAt ? Math.max(0, now - new Date(candidate.createdAt).getTime()) : Infinity
  const freshness = Number.isFinite(ageMs) ? 20 * Math.exp(-ageMs / (60 * DAY_MS)) : 0
  return relevance + sourceBoost[candidate.source] + popularity + freshness
}

/** Rank and case-insensitively deduplicate typeahead suggestions. */
export function rankSearchSuggestions(
  candidates: SearchSuggestionCandidate[],
  rawQuery: string,
  limit: number,
  now = Date.now()
): string[] {
  const query = searchable(rawQuery)
  if (!query || limit <= 0) return []

  const bestByLabel = new Map<string, { label: string; score: number }>()
  for (const candidate of candidates) {
    const label = candidate.label.trim()
    const key = searchable(label)
    const score = scoreSuggestion(candidate, query, now)
    if (!key || score <= 0) continue
    const current = bestByLabel.get(key)
    if (!current || score > current.score) bestByLabel.set(key, { label, score })
  }

  return Array.from(bestByLabel.values())
    .sort((left, right) => right.score - left.score || left.label.localeCompare(right.label))
    .slice(0, limit)
    .map(({ label }) => label)
}
