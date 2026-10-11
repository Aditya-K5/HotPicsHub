import test from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import ReactDOMServer from 'react-dom/server'
import { CldImage } from '../components/ui/cld-image'
import { getCldImageUrl } from 'next-cloudinary'

process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME = 'fwkbxat8'

test('LCP image optimization and responsive delivery', async (t) => {
  await t.test('Cloudinary URL generator applies f_auto, q_auto, and c_limit,w_600', () => {
    const url = getCldImageUrl({
      src: 'https://res.cloudinary.com/fwkbxat8/image/upload/v1789582078/Home/Girls/yjkkqwesllkokhdipmer.jpg',
      width: 600,
      format: 'auto',
      quality: 'auto',
    })

    assert.match(url, /f_auto/, 'URL must include f_auto for WebP/AVIF delivery')
    assert.match(url, /q_auto/, 'URL must include q_auto for compression')
    assert.match(url, /c_limit,w_600/, 'URL must cap width to 600px to avoid oversized downloads')
  })

  await t.test('LCP image renders with priority and preload link in SSR markup', () => {
    const markup = ReactDOMServer.renderToStaticMarkup(
      React.createElement(CldImage, {
        src: 'https://res.cloudinary.com/fwkbxat8/image/upload/v1789582078/Home/Girls/yjkkqwesllkokhdipmer.jpg',
        width: 600,
        height: 800,
        sizes: '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1536px) 25vw, 320px',
        alt: 'Adult model hot glamour photo - Shambhavi Singh, HD high-resolution adult pic | HotPicsHub',
        priority: true,
      })
    )

    assert.match(markup, /<link rel="preload" as="image"/, 'LCP element must output preload link for 0ms discovery')
    assert.match(markup, /imageSizes="\(max-width: 640px\) 50vw, \(max-width: 1024px\) 33vw, \(max-width: 1536px\) 25vw, 320px"/, 'Preload must include responsive imageSizes')
    assert.match(markup, /f_auto\/q_auto/, 'Markup must use auto format and quality')
  })

  await t.test('Below the fold images render with lazy loading and async decoding', () => {
    const markup = ReactDOMServer.renderToStaticMarkup(
      React.createElement(CldImage, {
        src: 'https://res.cloudinary.com/fwkbxat8/image/upload/v1789582078/Home/Girls/yjkkqwesllkokhdipmer.jpg',
        width: 600,
        height: 800,
        sizes: '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, (max-width: 1536px) 25vw, 320px',
        alt: 'Deferred gallery card',
        loading: 'lazy',
      })
    )

    assert.match(markup, /loading="lazy"/, 'Below fold image must have loading="lazy"')
    assert.match(markup, /decoding="async"/, 'Below fold image must have decoding="async"')
    assert.doesNotMatch(markup, /<link rel="preload"/, 'Non-LCP images must NOT have preload links')
  })
})
