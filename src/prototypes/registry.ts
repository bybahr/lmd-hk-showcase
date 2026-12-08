import type { ComponentType } from 'react'
import { lazy } from 'react'

export type Prototype = {
  slug: string
  title: string
  summary: string
  component: ComponentType
}

export const prototypes: Prototype[] = [
  {
    slug: 'example',
    title: 'Example',
    summary: 'Starter page. Copy this folder to begin a new prototype.',
    component: lazy(() => import('./example/Page')),
  },
  {
    slug: 'hk-showcase',
    title: 'HK Showcase',
    summary: 'HK site model, project-led: landmark slider, scroll-driven projects showcase, pinned industries, products, Saudi factory, news.',
    component: lazy(() => import('./hk-showcase/Page')),
  },
]
