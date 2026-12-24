// Structured data as a script tag. "<" is escaped so that text can never close the tag.
export const serializeJsonLd = data =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</` + 'script>'
