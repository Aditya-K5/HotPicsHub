/**
 * Generates rich, descriptive (10–15 words) alt text for Google Image Search optimization.
 * Google Image Search relies heavily on detailed context (subject, setting/outfit, and quality).
 */
export function formatImageAltText({
  altText,
  title,
  modelName,
  categoryName,
  celebrityName,
  creatorName,
  id,
}: {
  altText?: string | null
  title?: string | null
  modelName?: string | null
  categoryName?: string | null
  celebrityName?: string | null
  creatorName?: string | null
  id?: string
}): string {
  // If a descriptive custom alt text (at least 8 words) is already provided, preserve it
  if (altText && altText.trim().split(/\s+/).length >= 8) {
    return altText.trim()
  }

  const subject = modelName || celebrityName || creatorName || 'Adult model'
  const category = categoryName && categoryName !== 'Uncategorized' ? categoryName : 'glamour'
  
  // Clean title if it contains generic IDs or repeats model name
  let cleanTitle = (title || altText || '').trim()
  if (cleanTitle.toLowerCase().startsWith(subject.toLowerCase())) {
    cleanTitle = cleanTitle.substring(subject.length).replace(/^[\s\-–—:]+/, '').trim()
  }
  // Strip "#uuid" if present in title
  cleanTitle = cleanTitle.replace(/#\w{6,}/gi, '').trim()

  const actionPhrase = cleanTitle
    ? `featuring ${cleanTitle}`
    : 'sensual poses during erotic photoshoot'

  // Construct a natural 10-15 word descriptive caption
  return `${subject} posing in ${category} photoshoot ${actionPhrase}, high-resolution HD adult nude picture`
}
