<script>
  // Everything search engines and link previews read. Every page uses this.
  import { serializeJsonLd } from '$lib/utils/jsonld.js'
  export let title
  export let description
  export let path               // starts with /
  export let image = 'home'     // a file in static/og, without .png
  export let type = 'website'
  export let ld = null          // extra structured data: an object or a list
  export let noindex = false
  export let crumbs = []        // [[name, path], ...] below the homepage

  const site = 'https://daily-le.com'
  $: url = site + path
  $: img = `${site}/og/${image}.png`
  $: data = [
    ...(ld ? [ld].flat() : []),
    ...(crumbs.length ? [{ '@type': 'BreadcrumbList', itemListElement: [['daily-le', '/'], ...crumbs].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site + p })) }] : [])
  ]
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  {#if noindex}<meta name="robots" content="noindex" />{:else}<link rel="canonical" href={url} />{/if}
  <meta property="og:site_name" content="daily-le" />
  <meta property="og:type" content={type} />
  <meta property="og:title" content={title.replace(/ \| daily-le\.com$/, '')} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content={img} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  {#if data.length}{@html serializeJsonLd({ '@context': 'https://schema.org', '@graph': data })}{/if}
</svelte:head>
