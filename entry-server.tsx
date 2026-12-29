import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import { BASENAME } from './basename'

// 빌드할 때 vite.config.ts가 불러와서 페이지별 HTML 본문을 만든다. 브라우저에서는 쓰지 않는다.
export function render(url: string): string {
  return renderToString(
    <React.StrictMode>
      <StaticRouter basename={BASENAME} location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  )
}
