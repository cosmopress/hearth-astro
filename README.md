# Hearth

An Astro starter for a neighbourhood bakery or café. Hearth includes a menu, a shop visit page, a story page and a Markdown journal. It ships as static HTML with local photos, a sitemap and RSS. The site needs no client-side JavaScript, API keys or hosted fonts.

## Start a site

Create your own copy on GitHub with **Use this template** if available, or fork the repository. Open your copy in [CosmoPress](https://cosmopress.org/) or edit the files directly.

For local development, use Node.js 24 and run these commands in the folder containing `package.json`.

```sh
npm ci
npm run dev
```

## Before publishing

Hearth is a fictional bakery. Replace the sample address, email, phone, hours, prices, testimonials, Instagram destination and journal entries. The three photos were generated for this theme. The site URL defaults to `https://example.com`. Change it to your production address for canonical URLs, social previews, RSS and the sitemap. The directions link opens a Google Maps search for the street and city you enter.

## Edit with CosmoPress

| Editor area | What changes | Source |
| --- | --- | --- |
| Appearance | Identity, language, contact details, colours, display controls and announcements | [Site settings](src/site.config.ts) |
| Header & footer | Navigation, footer and social links | [Navigation](src/navigation.ts) |
| Pages → Home | Intro, links, section titles and photography | [Home](src/pages/index.astro) |
| Pages → About | Our story, baker photo and reorderable timeline | [About](src/pages/about.astro) |
| Pages → Visit | Contact introduction, photo and FAQ heading | [Visit](src/pages/visit.astro) |
| Pages → Menu | Menu introduction and group order invitation | [Menu](src/pages/menu.astro) |
| Lists → Offerings | Menu categories, names, descriptions, prices and featured items | [Offerings](src/data/offerings.json) |
| Lists → Hours | Shared opening times on Home, Visit and the footer | [Hours](src/data/hours.json) |
| Lists → FAQs | Expandable questions and answers on Visit | [FAQs](src/data/faqs.json) |
| Lists → Testimonials | Quotes and attributions on Home | [Testimonials](src/data/testimonials.json) |
| Posts → Journal | Stories, images, captions, categories, dates, tags and drafts | [Journal](src/content/journal/) |

### Change the menu

Add an offering, enter a category and type the price as you want it displayed, including currency. The menu groups identical category names and follows the order in which each category first appears. Reorder items within each group using the list. Check **Featured** to show an item on Home as well. Clearing every Featured checkbox hides that section. Keep one example in each list so the editor can copy its fields.

### Appearance

- `appearance.theme` accepts `light`, `dark` or `auto` to follow device settings. Choose `olive`, `clay`, `berry` or `espresso` for `appearance.accent`.
- `bakery.showPrices` controls prices on both Home and Menu. Turn off `bakery.showTestimonials` to hide the quotes.
- Set `bakery.announcement` and enable `bakery.showAnnouncement` for a seasonal special or holiday closure. It is off by default.
- `journal.postsOnHome` limits recent entries. Use zero to hide them. `journal.showReadingTime` toggles estimates based on 220 words per minute.
- Use a locale such as `en-CA` for `lang`. It sets the document language and date formatting. Edit page copy separately.

### Pages and posts

Replace images on the pages where they appear and update the alt text. The header supports one level of child links. When changing a section ID, update any links to it, including the footer link to `/visit/#faqs`.

Start with [The loaf we cut first](src/content/journal/first-loaf.md). A title and publication date are required. Add a category, tags and a summary as needed. Include alt text when using a cover. Keep posts in plain Markdown for visual editing. The filename becomes the URL, so `first-loaf.md` appears at `/journal/first-loaf/`.

Drafts are excluded from the site, [RSS feed](src/pages/rss.xml.ts) and sitemap. Use CosmoPress scheduling for timed publication. A future date alone does not hide a post. The journal route supports optional CosmoPress comments. Comments are disabled by default.

New pages can reuse [BaseLayout](src/layouts/BaseLayout.astro) and the [prose styles](src/styles/global.css). See the [CosmoPress theme guide](https://docs.cosmopress.org/guides/theme-development-tips/) for editor conventions.

## Deploy

```sh
npm run build
npm run preview
```

Publish `dist/` on a static host. Use the Astro preset on Vercel. For Cloudflare Workers, set the Worker name in [wrangler.jsonc](wrangler.jsonc) to match your project. Include the lockfile and dotfiles when sharing the starter.

## License

[MIT](LICENSE)
