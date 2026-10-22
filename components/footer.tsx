import Link from 'next/link'

export function Footer() {
  const categories = [
    { name: 'Asian Porn Pics', slug: 'asian' },
    { name: 'JAV Sex Photos', slug: 'jav' },
    { name: 'Top Pornstars', slug: 'pornstars' },
    { name: 'Anime & Hentai', slug: 'anime' },
    { name: 'E-Girl Nude Galleries', slug: 'e-girl' },
    { name: 'Desi Sex Photos', slug: 'desi-' },
    { name: 'Hollywood Babes', slug: 'hollywood' },
    { name: 'Hot Bollywood Pics', slug: 'bollywood' },
  ]

  const models = [
    { name: 'Eva Elfie Photos', slug: 'eva-elfie' },
    { name: 'Lana Rhoades Photos', slug: 'lana-rhoades' },
    { name: 'Alyx Star Sex Photos', slug: 'alyx-star' },
    { name: 'Blake Blossom XXX', slug: 'blake-blossom' },
    { name: 'Sweetie Fox Nudes', slug: 'sweetie-fox' },
    { name: 'Mia Melano Galleries', slug: 'mia-melano' },
    { name: 'Leah Gotti Hot Pics', slug: 'leah-gotti' },
    { name: 'Rae Lil Black Naked', slug: 'rae-lil-black' },
    { name: 'Savannah Bond Photos', slug: 'savannah-bond' },
    { name: 'Scarlett Jones Nudes', slug: 'scarlett-jones' },

    { name: 'Jewelz Blu XXX', slug: 'jewelz-blu' },
    { name: 'Leana Lovings Pics', slug: 'leana-lovings' },
    { name: 'Gigi Allens Galleries', slug: 'gigi-allens' },
    { name: 'Comatozze Hot Photos', slug: 'comatozze' },
  ]

  const popularTags = [
    { name: 'Sexy', slug: 'sexy' },
    { name: 'Big Boobs', slug: 'big-boobs' },
    { name: 'Anime', slug: 'anime' },
    { name: 'Brunette', slug: 'brunette' },
    { name: 'Blonde', slug: 'blonde' },
    { name: 'Hot', slug: 'hot' },
    { name: 'Busty', slug: 'busty' },
    { name: 'Asian', slug: 'asian' },
    { name: 'Porn Star', slug: 'porn-star' },
    { name: 'Cosplay', slug: 'cosplay' },
    { name: 'Lingerie', slug: 'lingerie' },
    { name: 'Petite', slug: 'petite' },
  ]

  return (
    <footer className="mt-16 border-t border-border/60 bg-muted/20 text-foreground" aria-label="Site footer">
      <div className="mx-auto max-w-[1500px] px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: About & Compliance */}
          <div className="flex flex-col gap-3">
            <div
              className="text-lg font-bold tracking-tight uppercase"
              style={{ fontFamily: 'var(--font-bankgothic), "Bank Gothic", sans-serif' }}
            >
              Hot Pics Hub
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Hot Pics Hub (HotPicsHub) is your premiere destination for free Hot & sexy HD photos, celebrity pics, and nude model galleries. Explore 10,000 of high-resolution photos of your favorite models, pornstars, celebrities, and actresses updated daily.
            </p>
            <div className="mt-2 rounded-lg border border-border/60 bg-background/60 p-3 text-[11px] text-muted-foreground leading-normal">
              <span className="font-semibold text-foreground block mb-1">Content Notice</span>
              This website contains mature glamour and photoshoot material intended for consenting adults (or legal age in your jurisdiction).
            </div>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
              Popular Categories
            </h3>
            <ul className="flex flex-col gap-2 text-xs">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/categories/${c.slug}`}
                    className="text-muted-foreground hover:text-foreground transition-colors hover:underline"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/categories"
                  className="font-semibold text-foreground/90 hover:text-foreground transition-colors"
                >
                  View All Categories →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Models */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
              Top Pornstars
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2 text-xs">
              {models.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/models/${m.slug}`}
                    className="text-muted-foreground hover:text-foreground transition-colors hover:underline truncate block"
                  >
                    {m.name}
                  </Link>
                </li>
              ))}
              <li className="col-span-full pt-1">
                <Link
                  href="/pornstar"
                  className="font-semibold text-foreground/90 hover:text-foreground transition-colors"
                >
                  View All Pornstars Directory →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Quick Links & Legal */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
              Legal, Safety & Compliance
            </h3>
            <ul className="flex flex-col gap-2 text-xs">
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  Terms of Service (18+)
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/dmca" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  DMCA Copyright Takedown
                </Link>
              </li>
              <li>
                <Link href="/2257" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  18 U.S.C. § 2257 Compliance
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors font-medium">
                  Contact Us &amp; Model Removal
                </Link>
              </li>
              <li className="pt-1 border-t border-border/40">
                <Link href="/categories" className="text-muted-foreground hover:text-foreground transition-colors">
                  Categories Directory
                </Link>
              </li>
              <li>
                <Link href="/pornstar" className="text-muted-foreground hover:text-foreground transition-colors">
                  Pornstars Directory
                </Link>
              </li>
              <li>
                <Link href="/tags" className="text-muted-foreground hover:text-foreground transition-colors">
                  Tags &amp; Themes
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  Image Sitemap (XML)
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/Aditya475737905"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <svg className="size-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <span>Follow on X (@Aditya475737905)</span>
                </a>
              </li>
            </ul>
            <div className="mt-4 rounded-lg border border-red-500/20 bg-red-950/15 p-2.5 text-[11px] text-muted-foreground leading-relaxed">
              <span className="font-semibold text-red-300 block mb-0.5">Strict Zero Tolerance</span>
              No child sexual abuse material (CSAM) or under-18 photos. All depicted persons were at least 18 years old at the time of creation. Records required by 18 U.S.C. § 2257 are maintained by respective content keepers.
            </div>
          </div>
        </div>

        {/* Popular Tags Row */}
        <div className="mt-8 border-t border-border/40 pt-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground mr-1">Trending Tags:</span>
            {popularTags.map((tag) => (
              <Link
                key={tag.slug}
                href={`/tags/${tag.slug}`}
                className="rounded-full border border-border/50 bg-background/50 px-2.5 py-0.5 text-xs text-muted-foreground transition hover:border-foreground/30 hover:text-foreground hover:bg-muted/40"
              >
                #{tag.name}
              </Link>
            ))}
            <Link
              href="/tags"
              className="text-xs font-semibold text-foreground/80 hover:text-foreground transition-colors ml-1"
            >
              All Tags →
            </Link>
          </div>
        </div>

        {/* Bottom Bar with Legal Links */}
        <div className="mt-8 border-t border-border/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-3">
            <p>© {new Date().getFullYear()} HotPicsHub. Free HD Adult Photos &amp; Actresses Pics. All rights reserved.</p>
            <a
              href="https://x.com/Aditya475737905"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
              title="Official X Profile"
            >
              <svg className="size-3 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span>@Aditya475737905</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <span className="text-border">•</span>
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <span className="text-border">•</span>
            <Link href="/dmca" className="hover:text-foreground transition-colors">
              DMCA Notice
            </Link>
            <span className="text-border">•</span>
            <Link href="/2257" className="hover:text-foreground transition-colors">
              18 U.S.C. 2257
            </Link>
            <span className="text-border">•</span>
            <Link href="/contact" className="hover:text-foreground transition-colors font-medium text-foreground">
              Contact &amp; Takedown
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
