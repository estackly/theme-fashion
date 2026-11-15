# Fashion — Estackly Theme SDK reference theme

An editorial fashion theme for Estackly stores: serif headlines, tall product
photos, a warm photo background and a calm palette. It is the reference
theme for the [Theme SDK](https://developers.estackly.com) — start your own
theme by copying it.

## What's inside

```
theme/                 the theme itself (this folder is what gets zipped)
  theme.json           name, version, api_version and theme settings
  layout/theme.liquid  the page shell
  templates/*.json     which sections each page shows (merchants edit these in the builder)
  sections/*.liquid    hero, category tiles, product rows, story, newsletter, promises,
                       header, footer, product, category, search, cart, page, not found
  snippets/*.liquid    product card, price, icons, breadcrumbs, pagination
  assets/              theme.css (built) and theme.js (menu, search, gallery)
  locales/             en.default.json
src/theme.css          Tailwind input
tailwind.config.js     builds assets/theme.css from the classes the theme uses
```

## Build and upload

```sh
npm install
npm run build          # writes theme/assets/theme.css and fashion.zip
```

Upload `fashion.zip` in your store's admin under **Settings → Developers →
Themes**, preview it, then publish. Uploads are checked; any problem is
listed with its file and line.

## Notes

- Theme objects are Storefront API objects (`product`, `category`, `cart`…),
  documented at https://developers.estackly.com.
- Product lists come from `catalog.newest`, `.featured`, `.on_sale` and
  `.top_rated`; the product row section picks one with a setting.
- Checkout and account pages stay Estackly's own, so payments stay secure.
- Not included compared with the built-in Fashion theme: listing filters,
  wishlist buttons on cards, Buy now and the size guide.

MIT licensed.
