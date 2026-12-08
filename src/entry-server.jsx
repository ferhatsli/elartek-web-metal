// Build-time renderer used by scripts/prerender.mjs to write static HTML for every page.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'

export { pageMeta, getPageMeta, SITE_URL, SITE_NAME } from './seo'

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}
