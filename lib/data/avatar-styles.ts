export type AvatarStyleItem = {
  id: string
  name: string
  style: string
  styleName: string
  url: string
  category?: string
}

export type DiceBearStyleDefinition = {
  id: string
  name: string
  slug: string
  description: string
}

export const SUPPORTED_DICEBEAR_STYLES: DiceBearStyleDefinition[] = [
  {
    id: 'notionists-neutral',
    name: 'Notionists Neutral',
    slug: 'notionists-neutral',
    description: 'Minimalist hand-drawn illustration style avatars',
  },
  {
    id: 'notionists',
    name: 'Notionists',
    slug: 'notionists',
    description: 'Full illustrated character portraits in Notion style',
  },
  {
    id: 'voxel-bot',
    name: 'Voxel Bot',
    slug: 'voxel-bot',
    description: '3D voxel-art style robot avatars',
  },
  {
    id: 'lorelei',
    name: 'Lorelei',
    slug: 'lorelei',
    description: 'Vibrant expressive line-art illustrated avatars',
  },
  {
    id: 'lorelei-neutral',
    name: 'Lorelei Neutral',
    slug: 'lorelei-neutral',
    description: 'Clean modern line-art portraits',
  },
  {
    id: 'croodles-neutral',
    name: 'Croodles Neutral',
    slug: 'croodles-neutral',
    description: 'Playful doodle-style hand-sketched avatars',
  },
  {
    id: 'croodles',
    name: 'Croodles',
    slug: 'croodles',
    description: 'Full whimsical doodle avatars',
  },
  {
    id: 'big-ears',
    name: 'Big Ears',
    slug: 'big-ears',
    description: 'Friendly, quirky cartoon character portraits',
  },
  {
    id: 'avataaars-neutral',
    name: 'Avataaars Neutral',
    slug: 'avataaars-neutral',
    description: 'Expressive modern Avataaars style avatars',
  },
]

export function getDiceBearAvatarUrl(slug: string, seed: string): string {
  return `https://api.dicebear.com/10.x/${slug}/svg?seed=${encodeURIComponent(seed)}`
}

const SEEDS = [
  'Felix',
  'Aria',
  'Leo',
  'Maya',
  'Oliver',
  'Chloe',
  'Jasper',
  'Zoe',
]

/**
 * 8 DiceBear Avatar Styles with 8 unique curated character avatars per style (64 total).
 */
export const UNIQUE_AVATAR_STYLES: AvatarStyleItem[] = SUPPORTED_DICEBEAR_STYLES.flatMap((st) =>
  SEEDS.map((seed, idx) => ({
    id: `${st.slug}-${idx + 1}`,
    name: `${st.name} ${seed}`,
    style: st.slug,
    styleName: st.name,
    url: getDiceBearAvatarUrl(st.slug, seed),
  }))
)
