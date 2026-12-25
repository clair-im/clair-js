// Compiled, never run: what an editor should accept and refuse.
import { Clair, type AmazonProductResponse } from "../dist/index.js";

const clair = new Clair({ apiKey: "k" });

export async function accepted() {
  const { product }: AmazonProductResponse = await clair.amazon.product({ asin: "B0CF3VGQFL", country: "ca" });
  const price: number | null = product.price;
  const { results } = await clair.googleSearch({ q: "coffee", page: 2 });
  const url: string = results[0]!.url;
  await clair.facebook.posts({ page: "NASA" });
  await clair.scrape({ url: "https://example.com", render: true, actions: [{ type: "click", selector: "#more" }] });
  await clair.googleNews();
  for await (const review of clair.paginate(clair.trustpilot.reviews, { domain: "stripe.com" }, { maxPages: 2 })) {
    const rating: number | null = review.rating;
    void rating;
  }
  return [price, url];
}

export function refused() {
  // @ts-expect-error asin is required
  void clair.amazon.product({});
  // @ts-expect-error no such parameter
  void clair.googleSearch({ q: "coffee", limit: 5 });
  // @ts-expect-error maxPages is required
  clair.paginate(clair.trustpilot.reviews, { domain: "stripe.com" }, {});
  // @ts-expect-error a product is not a list
  clair.paginate(clair.amazon.product, { asin: "x" }, { maxPages: 1 });
}
