# Clair for JavaScript and TypeScript

The JavaScript SDK for [Clair](https://clair.im): live web data for AI agents and
workflows. Get structured data from Google, Amazon, LinkedIn, Instagram and more
through one API, with typed answers for every endpoint. It has no dependencies.

```bash
npm install clair-sdk
```

Needs Node.js 20.19 or newer. Use it on a server only: a key in a browser or a
mobile app can be copied.

## Start

Create a key on the [dashboard](https://clair.im/dashboard) and set it as
`CLAIR_API_KEY`. New accounts get $1 of free credit once, with no card.

```ts
import { Clair } from "clair-sdk";

const clair = new Clair();

const places = await clair.googleMaps.search({ q: "dentists in Denver", places: 40 });
for (const place of places.results) console.log(place.title, place.phone, place.website);

const { product } = await clair.amazon.product({ asin: "B0CF3VGQFL", country: "us" });
console.log(product.title, product.price, product.currency);
```

Methods are named after the endpoint's path: `/v1/google-search` is
`clair.googleSearch`, and `/v1/linkedin/company-posts` is
`clair.linkedin.companyPosts`. Your editor shows each one's parameters and
fields. The [docs](https://clair.im/docs) describe them too.

A value the source does not show is `null`.

## Page through a list

Each page is one billed call, so you say how many you want at most.

```ts
for await (const review of clair.paginate(clair.trustpilot.reviews, { domain: "stripe.com" }, { maxPages: 3 })) {
  console.log(review.rating, review.title);
}
```

## Handle errors

```ts
import { ClairAPIError } from "clair-sdk";

try {
  await clair.amazon.product({ asin: "B0ZZZZZZZZ" });
} catch (error) {
  if (!(error instanceof ClairAPIError)) throw error;
  if (error.code === "not_found") {
    // no such product in this marketplace
  } else if (error.code === "quota_exceeded") {
    // out of credit: top up at https://clair.im/dashboard/billing
  }
}
```

The client tries again by itself, twice, when Clair is busy or a page failed to
load. Change that with `new Clair({ maxRetries: 0 })`. If no answer arrives, it
throws `ClairConnectionError` and does not repeat the call, because the first
one may have been billed. All
[error codes](https://clair.im/docs/authentication#errors) are in the docs.

An account runs 5 calls at once, or 10 after its first top-up.

## Watch what you spend

```ts
const clair = new Clair({
  onResponse: (meta) => console.log(meta.path, meta.costUsd, meta.balanceRemainingUsd),
});

const { balance } = await clair.account(); // free
```

See [pricing](https://clair.im/pricing) for what each endpoint costs.

## Other options

- **Stop a call:** pass a signal as the second argument, such as
  `clair.googleSearch({ q: "coffee" }, { signal })`.
- **Types:** each endpoint exports its own, such as `AmazonProductParams` and
  `AmazonProductResponse`.
- **Call an endpoint newer than your version:**
  `clair.get("/v1/google-search", { q: "coffee" })`.

## Contribute

`src/generated/` is written from Clair's public
[OpenAPI specs](https://clair.im/docs/response-format) by `npm run generate`.
Everything else is written by hand. `npm test` builds and checks it all.

Questions: [hello@clair.im](mailto:hello@clair.im) or an
[issue](https://github.com/clair-im/clair-js/issues).

## License

[MIT](LICENSE)
