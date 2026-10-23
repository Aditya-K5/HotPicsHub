export type AvatarStyleItem = {
  id: string
  name: string
  url: string
  category?: string
}

/**
 * Unique Avatar Styles repository.
 * Users can choose any of these curated avatar styles or upload their own custom avatar.
 * Additional unique styles can be plugged directly into this array.
 */
export const UNIQUE_AVATAR_STYLES: AvatarStyleItem[] = [
  {
    id: 'cyber-neon',
    name: 'Cyber Neon',
    url: 'https://api.dicebear.com/7.x/bottts-neutral/svg?seed=CyberNeon&backgroundColor=0d1117,161b22',
  },
  {
    id: 'anime-glow',
    name: 'Anime Glow',
    url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=AuraGlow&backgroundColor=ffd5dc,ffdfbf',
  },
  {
    id: 'cosmic-star',
    name: 'Cosmic Star',
    url: 'https://api.dicebear.com/7.x/bottts/svg?seed=CosmicStar&backgroundColor=2e1065,4c1d95',
  },
  {
    id: 'synthwave',
    name: 'Synthwave',
    url: 'https://api.dicebear.com/7.x/shapes/svg?seed=Synthwave&backgroundColor=701a75,831843',
  },
  {
    id: 'pixel-hero',
    name: 'Pixel Hero',
    url: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=PixelHero&backgroundColor=1e293b',
  },
  {
    id: 'aesthetic-cat',
    name: 'Aesthetic Cat',
    url: 'https://api.dicebear.com/7.x/micah/svg?seed=Aesthetic&backgroundColor=fce7f3,ede9fe',
  },
  {
    id: 'vibrant-pop',
    name: 'Vibrant Pop',
    url: 'https://api.dicebear.com/7.x/notionists/svg?seed=VibrantPop&backgroundColor=fef08a,fed7aa',
  },
  {
    id: 'mystic-shadow',
    name: 'Mystic Shadow',
    url: 'https://api.dicebear.com/7.x/thumbs/svg?seed=Mystic&backgroundColor=0f172a,1e1b4b',
  },
]
