import { Helmet } from 'react-helmet-async'

interface MetaProps {
  title?: string
  description?: string
  canonical?: string
  noindex?: boolean
  og?: Partial<Record<'title'|'description'|'image'|'type'|'url', string>>
  twitter?: Partial<Record<'card'|'title'|'description'|'image', string>>
}

export function Meta({ title, description, canonical, noindex, og = {}, twitter = {} }: MetaProps) {
  return (
    <Helmet>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {canonical && <link rel="canonical" href={canonical} />}
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      {og.title && <meta property="og:title" content={og.title} />}
      {og.description && <meta property="og:description" content={og.description} />}
      {og.image && <meta property="og:image" content={og.image} />}
      {og.type && <meta property="og:type" content={og.type} />}
      {og.url && <meta property="og:url" content={og.url} />}
      {twitter.card && <meta name="twitter:card" content={twitter.card} />}
      {twitter.title && <meta name="twitter:title" content={twitter.title} />}
      {twitter.description && <meta name="twitter:description" content={twitter.description} />}
      {twitter.image && <meta name="twitter:image" content={twitter.image} />}
    </Helmet>
  )
}
