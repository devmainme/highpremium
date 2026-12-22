import type { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://highpremium.com.br'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const pages = [
    { url: BASE_URL, priority: 1.0 },
    { url: `${BASE_URL}/revisao-preventiva`, priority: 0.9 },
    { url: `${BASE_URL}/troca-oleo-cambio`, priority: 0.9 },
    { url: `${BASE_URL}/retoque-expresso`, priority: 0.9 },
    { url: `${BASE_URL}/suspensao-automotiva`, priority: 0.9 },
    { url: `${BASE_URL}/amassado-expresso`, priority: 0.9 },
    { url: `${BASE_URL}/revisao-eletrica`, priority: 0.9 },
    { url: `${BASE_URL}/funilaria-pintura`, priority: 0.8 },
  ]

  return pages.map(({ url, priority }) => ({
    url,
    lastModified: now,
    changeFrequency: 'monthly',
    priority,
  }))
}
