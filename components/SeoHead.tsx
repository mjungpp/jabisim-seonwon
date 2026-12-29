import React from 'react'
import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import { SITE_URL, OG_IMAGE_URL, ORGANIZATION_JSON_LD } from '../seoRoutes'

interface SeoHeadProps {
  title?: string
  description?: string
  keywords?: string
  extraJsonLd?: Record<string, unknown>
}

const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  keywords,
  extraJsonLd,
}) => {
  const location = useLocation()
  const cleanPath = location.pathname.replace(/^\/+|\/+$/g, '')
  const canonicalUrl = cleanPath ? `${SITE_URL}/${cleanPath}/` : `${SITE_URL}/`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="자비심선원" />
      <meta property="og:locale" content="ko_KR" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={OG_IMAGE_URL} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE_URL} />

      {/* JSON-LD Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(ORGANIZATION_JSON_LD)}
      </script>
      {extraJsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(extraJsonLd)}
        </script>
      )}
    </Helmet>
  )
}

export default SeoHead
