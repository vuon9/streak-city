// The picture of a story: the free one that leads its Wikipedia page, with the name of its maker. It is asked for only when somebody opens the story.
async function ask(host, q) { const r = await fetch(`https://${host}/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: 2, origin: '*', ...q })}`); return (await r.json()).query?.pages?.[0]; }
export async function picture(link) {                        // { src, page, by } or null, when the page has no free picture or the story comes from another site
  const [, host, title] = link.match(/^https:\/\/([a-z]+\.wikipedia\.org)\/wiki\/([^#?]+)/) ?? []; if (!host) return null;
  const name = (await ask(host, { titles: decodeURIComponent(title), redirects: 1, prop: 'pageimages', piprop: 'name', pilicense: 'free' }))?.pageimage; if (!name) return null;
  const info = (await ask('commons.wikimedia.org', { titles: `File:${name}`, prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: 500, iiextmetadatafilter: 'Artist|LicenseShortName' }))?.imageinfo?.[0]; if (!info) return null;   // 500 is one of the widths that Wikimedia keeps ready
  const says = (key) => new DOMParser().parseFromString(info.extmetadata?.[key]?.value ?? '', 'text/html').body.textContent.trim().replace(/\s+/g, ' ');
  return { src: info.thumburl, page: info.descriptionurl, by: ['Artist', 'LicenseShortName'].map(says).filter(Boolean).join(', ') };
}
