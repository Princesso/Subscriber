# Subscriber

A HTML and CSS landing page for the Reader's club. The "Find out more" button submits a Mailchimp signup form.

## Technologies

- HTML
- CSS
- Bootstrap 3.4.1 (CSS only, loaded from jsDelivr)
- Roboto from Google Fonts

## Preview locally

No install or build step is needed. Serve the repository folder with any static file server, for example:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser. You can also open `index.html` directly.

## Checks

The page checks need Node.js 22 or newer and no installed packages:

```sh
node scripts/check-site.mjs
npx --yes html-validate@11 index.html
```

`scripts/check-site.mjs` confirms that the page declares its language and character set, that local files it references exist, and that the expired Facebook CDN background URL and unused scripts have not come back. GitHub Actions runs both checks on Node.js 22 and 24.

## Notes

- The original background photo was hosted on a Facebook CDN URL that expired in December 2018. The image is not in this repository, so the page uses the plain grey backdrop that the missing image left behind.
- The published GitHub Pages site is built from the `gh-pages` branch, which has one extra stylesheet commit that adds `!important` to the button margins. This branch fixes the same button placement on `master` with a more specific selector.
