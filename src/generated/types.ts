// Generated from https://clair.im/openapi by scripts/generate.mjs. Do not edit.

export type AmazonSearchParams = {
  /** Product keyword. Required unless `category_id` or `seller_id` is set. */
  q?: string;
  /** Numeric browse node, e.g. `12879431`, from `GET /v1/amazon/categories` or a best-seller page. */
  category_id?: string;
  /** Only this seller's listings, e.g. `AWZI6BA70DZZD`, from `offers[].seller.seller_id` or a product's `sold_by`. Sponsored cards are dropped. */
  seller_id?: string;
  /** `relevance` (default), `price_low_to_high`, `price_high_to_low`, `reviews`, `newest`, or `best_sellers`. */
  sort_by?: string;
  /** Lowest price, in the marketplace currency. */
  min_price?: number | string;
  /** Highest price, in the marketplace currency. */
  max_price?: number | string;
  /** Brand name, e.g. `Logitech`. No commas. */
  brand?: string;
  /** `true` for Prime-eligible items only. Amazon US only; other countries return 400. */
  prime?: boolean;
  /** `4` for Amazon's 4 Stars & Up filter. */
  min_rating?: number | string;
  /** `new`, `used`, or `renewed`. A condition the marketplace does not offer returns 400. */
  condition?: string;
  /** `coupons`, `todays_deals`, or `all_discounts`. */
  deals?: string;
  /** Page to open, 1 to 10. Default 1. Send `page` or `cursor`, not both. */
  page?: number;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
  /** Marketplace: `us` (default), `gb`, `ca`, `au`, `in`, `de`, `es`, `nl`, `be`, or `jp`. Sets the Amazon domain, currency, and request location. */
  country?: string;
  /** Delivery postal code in that country, e.g. `10001`. Prices, stock, delivery dates, and the buy-box seller follow it. A call with it is billed at the endpoint's delivery-postcode rate. */
  zip_code?: string;
};

export type AmazonSearchResponse = {
  /** Always "amazon". */
  engine: "amazon";
  /** Always "ecommerce". */
  family: "ecommerce";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string | null;
    page: number;
    category_id: string | null;
    /** Only this seller's listings, as on the seller's storefront. */
    seller_id: string | null;
    sort_by: "relevance" | "price_low_to_high" | "price_high_to_low" | "reviews" | "newest" | "best_sellers" | (string & {});
    min_price: number | null;
    max_price: number | null;
    brand: string | null;
    prime: boolean;
    condition: "new" | "used" | "renewed" | (string & {}) | null;
    min_rating: 4 | null;
    deals: "coupons" | "todays_deals" | "all_discounts" | (string & {}) | null;
    country: "us" | "gb" | "ca" | "au" | "in" | "de" | "es" | "nl" | "be" | "jp" | (string & {});
    /** The delivery location prices and delivery are for. */
    zip_code: string | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    asin: string;
    title: string;
    /** Absolute URL. */
    url: string;
    /** The price as the page prints it. */
    price_text: string | null;
    price: number | null;
    /** ISO 4217 code, such as USD. */
    currency: string | null;
    original_price_text: string | null;
    original_price: number | null;
    rating: number | null;
    ratings_count: number | null;
    badge: string | null;
    /** As Amazon prints it, "1K+ bought in past month". */
    sales_volume: string | null;
    image_url: string | null;
    /** Paid placement. Only search keeps these; lookup and seller products drop them. */
    sponsored: boolean;
    /** Amazon US only: true when the card offers Prime delivery, false when it shows delivery without Prime. Other marketplaces show no Prime marker, so this is null there, as it is for a card with no delivery. */
    is_prime: boolean | null;
    delivery: string | null;
    coupon: {
      text: string;
      /** The price as the page prints it. */
      price_text: string | null;
      price: number | null;
    } | null;
    /** The card's "More Buying Choices" line: cheapest other offer and how many there are. */
    other_offers: {
      min_price_text: string;
      min_price: number | null;
      offers_count: number | null;
    } | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type AmazonProductParams = {
  /** 10-character Amazon ASIN. */
  asin: string;
  /** Marketplace: `us` (default), `gb`, `ca`, `au`, `in`, `de`, `es`, `nl`, `be`, or `jp`. Sets the Amazon domain, currency, and request location. */
  country?: string;
  /** Delivery postal code in that country, e.g. `10001`. Prices, stock, delivery dates, and the buy-box seller follow it. A call with it is billed at the endpoint's delivery-postcode rate. */
  zip_code?: string;
};

export type AmazonProductResponse = {
  /** Always "amazon". */
  engine: "amazon";
  /** Always "ecommerce". */
  family: "ecommerce";
  /** The request as resolved, with defaults filled in. */
  query: {
    asin: string;
    country: "us" | "gb" | "ca" | "au" | "in" | "de" | "es" | "nl" | "be" | "jp" | (string & {});
    /** The delivery location prices and delivery are for. */
    zip_code: string | null;
  };
  /** The product page. Fields Amazon does not show are null or empty. */
  product: {
    asin: string;
    title: string;
    brand: string | null;
    authors: Array<string>;
    /** Absolute URL. */
    url: string;
    /** The price as the page prints it. */
    price_text: string | null;
    price: number | null;
    /** ISO 4217 code, such as USD. */
    currency: string | null;
    original_price_text: string | null;
    original_price: number | null;
    availability: string | null;
    sold_by: {
      seller_id: string | null;
      name: string;
    } | null;
    ships_from: string | null;
    delivery: string | null;
    delivery_location: string | null;
    rating: number | null;
    ratings_count: number | null;
    rating_distribution: Array<{
      stars: number;
      percent: number;
    }> | null;
    /** As Amazon prints it, "5K+ bought in past month"; null when the page shows none. */
    sales_volume: string | null;
    /** The "Customers say" block: Amazon's summary of the reviews and the aspects they mention. Null when the page has none. */
    customers_say: {
      /** Amazon's AI summary of the reviews, as the page shows it. */
      summary: string;
      aspects: Array<{
        /** As Amazon labels it: "Sound quality", "Value for money". */
        name: string;
        sentiment: "positive" | "negative" | "mixed" | (string & {});
        /** Reviews that mention it. */
        mentions: number | null;
        positive_mentions: number | null;
        negative_mentions: number | null;
        /** Amazon's one-line summary of what reviews say about it. */
        summary: string | null;
      }>;
    } | null;
    image_url: string | null;
    images: Array<string>;
    bullets: Array<string>;
    description: string | null;
    categories: Array<string>;
    best_sellers_rank: Array<{
      rank: number;
      category: string;
    }>;
    specifications: Record<string, string>;
    identifiers: {
      isbn_10: string | null;
      isbn_13: string | null;
      upc: string | null;
      model_number: string | null;
    };
    variants: Array<{
      asin: string;
      selected: boolean;
      attributes: Record<string, string>;
    }>;
    formats: Array<{
      name: string;
      asin: string | null;
      /** The price as the page prints it. */
      price_text: string | null;
      price: number | null;
      selected: boolean;
    }>;
  };
};

export type AmazonReviewsParams = {
  /** 10-character Amazon ASIN. */
  asin: string;
  /** Marketplace: `gb`, `ca`, `au`, `in`, `de`, `es`, `nl`, `be`, or `jp`. `us` is not supported. */
  country: string;
  /** Delivery postal code in that country, e.g. `10001`. Prices, stock, delivery dates, and the buy-box seller follow it. A call with it is billed at the endpoint's delivery-postcode rate. */
  zip_code?: string;
};

export type AmazonReviewsResponse = {
  /** Always "amazon". */
  engine: "amazon";
  /** Always "ecommerce". */
  family: "ecommerce";
  /** The request as resolved, with defaults filled in. */
  query: {
    asin: string;
    country: "us" | "gb" | "ca" | "au" | "in" | "de" | "es" | "nl" | "be" | "jp" | (string & {});
    /** The delivery location prices and delivery are for. */
    zip_code: string | null;
  };
  /** asin, title, rating, ratings_count, rating_distribution. */
  product: {
    asin: string;
    title: string;
    rating: number | null;
    ratings_count: number | null;
    rating_distribution: Array<{
      stars: number;
      percent: number;
    }> | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    review_id: string;
    title: string | null;
    body: string | null;
    rating: number | null;
    author: string | null;
    /** YYYY-MM-DD. */
    date: string | null;
    country: string | null;
    verified_purchase: boolean;
    variant: string | null;
    helpful_votes_count: number | null;
    /** Absolute URL. */
    url: string;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: string | null;
};

export type AmazonOffersParams = {
  /** 10-character Amazon ASIN. */
  asin: string;
  /** Marketplace: `us` (default), `gb`, `ca`, `au`, `in`, `de`, `es`, `nl`, `be`, or `jp`. Sets the Amazon domain, currency, and request location. */
  country?: string;
  /** Delivery postal code in that country, e.g. `10001`. Prices, stock, delivery dates, and the buy-box seller follow it. A call with it is billed at the endpoint's delivery-postcode rate. */
  zip_code?: string;
};

export type AmazonOffersResponse = {
  /** Always "amazon". */
  engine: "amazon";
  /** Always "ecommerce". */
  family: "ecommerce";
  /** The request as resolved, with defaults filled in. */
  query: {
    asin: string;
    country: "us" | "gb" | "ca" | "au" | "in" | "de" | "es" | "nl" | "be" | "jp" | (string & {});
    /** The delivery location prices and delivery are for. */
    zip_code: string | null;
  };
  /** asin, title, rating, ratings_count, url. */
  product: {
    asin: string;
    title: string | null;
    rating: number | null;
    ratings_count: number | null;
    /** Absolute URL. */
    url: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    condition: string | null;
    /** The price as the page prints it. */
    price_text: string | null;
    price: number | null;
    /** ISO 4217 code, such as USD. */
    currency: string | null;
    original_price_text: string | null;
    original_price: number | null;
    delivery: string | null;
    ships_from: string | null;
    seller: {
      seller_id: string | null;
      name: string | null;
      rating: number | null;
      ratings_count: number | null;
      positive_percent: number | null;
    };
  }>;
  /** Always null: the source shows one page. */
  next_cursor: string | null;
};

export type AmazonLookupParams = {
  /** UPC (12), EAN (13), GTIN-8, GTIN-14, or ISBN-10. */
  gtin: string;
  /** Marketplace: `us` (default), `gb`, `ca`, `au`, `in`, `de`, `es`, `nl`, `be`, or `jp`. Sets the Amazon domain, currency, and request location. */
  country?: string;
  /** Delivery postal code in that country, e.g. `10001`. Prices, stock, delivery dates, and the buy-box seller follow it. A call with it is billed at the endpoint's delivery-postcode rate. */
  zip_code?: string;
};

export type AmazonLookupResponse = {
  /** Always "amazon". */
  engine: "amazon";
  /** Always "ecommerce". */
  family: "ecommerce";
  /** The request as resolved, with defaults filled in. */
  query: {
    gtin: string;
    country: "us" | "gb" | "ca" | "au" | "in" | "de" | "es" | "nl" | "be" | "jp" | (string & {});
    /** The delivery location prices and delivery are for. */
    zip_code: string | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    asin: string;
    title: string;
    /** Absolute URL. */
    url: string;
    /** The price as the page prints it. */
    price_text: string | null;
    price: number | null;
    /** ISO 4217 code, such as USD. */
    currency: string | null;
    original_price_text: string | null;
    original_price: number | null;
    rating: number | null;
    ratings_count: number | null;
    badge: string | null;
    /** As Amazon prints it, "1K+ bought in past month". */
    sales_volume: string | null;
    image_url: string | null;
    /** Paid placement. Only search keeps these; lookup and seller products drop them. */
    sponsored: boolean;
    /** Amazon US only: true when the card offers Prime delivery, false when it shows delivery without Prime. Other marketplaces show no Prime marker, so this is null there, as it is for a card with no delivery. */
    is_prime: boolean | null;
    delivery: string | null;
    coupon: {
      text: string;
      /** The price as the page prints it. */
      price_text: string | null;
      price: number | null;
    } | null;
    /** The card's "More Buying Choices" line: cheapest other offer and how many there are. */
    other_offers: {
      min_price_text: string;
      min_price: number | null;
      offers_count: number | null;
    } | null;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: string | null;
};

export type AmazonSellerParams = {
  /** Amazon seller id, e.g. `A245R8VFMDKNT1`, from an offer's `seller.seller_id`. */
  seller_id: string;
  /** Marketplace: `us` (default), `gb`, `ca`, `au`, `in`, `de`, `es`, `nl`, `be`, or `jp`. Sets the Amazon domain, currency, and request location. */
  country?: string;
  /** Delivery postal code in that country, e.g. `10001`. Prices, stock, delivery dates, and the buy-box seller follow it. A call with it is billed at the endpoint's delivery-postcode rate. */
  zip_code?: string;
};

export type AmazonSellerResponse = {
  /** Always "amazon". */
  engine: "amazon";
  /** Always "ecommerce". */
  family: "ecommerce";
  /** The request as resolved, with defaults filled in. */
  query: {
    seller_id: string;
    country: "us" | "gb" | "ca" | "au" | "in" | "de" | "es" | "nl" | "be" | "jp" | (string & {});
    /** The delivery location prices and delivery are for. */
    zip_code: string | null;
  };
  /** The seller page. */
  seller: {
    seller_id: string;
    name: string;
    /** Absolute URL. */
    url: string;
    /** Absolute URL. */
    storefront_url: string;
    logo_url: string | null;
    rating: number | null;
    ratings_count: number | null;
    positive_percent: number | null;
    ratings: {
      last_30_days: {
        rating: number | null;
        ratings_count: number | null;
      } | null;
      last_90_days: {
        rating: number | null;
        ratings_count: number | null;
      } | null;
      last_12_months: {
        rating: number | null;
        ratings_count: number | null;
      } | null;
      lifetime: {
        rating: number | null;
        ratings_count: number | null;
      } | null;
    };
    rating_distribution: Array<{
      stars: number;
      percent: number;
    }> | null;
    business_name: string | null;
    business_address: string | null;
    about: string | null;
    feedback: Array<{
      rating: number | null;
      text: string | null;
      author: string | null;
      /** YYYY-MM-DD. */
      date: string | null;
    }>;
  };
};

export type AmazonBestsellersParams = {
  /** Best-seller slug, e.g. `electronics` or `books`. */
  category: string;
  /** Subcategory node from `subcategories[]`. */
  node_id?: string;
  /** Amazon ranks 30 a page, 60 in all. Page to open, 1 to 2. Default 1. Send `page` or `cursor`, not both. */
  page?: number;
  /** Amazon ranks 30 a page, 60 in all. `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
  /** Marketplace: `us` (default), `gb`, `ca`, `au`, `in`, `de`, `es`, `nl`, `be`, or `jp`. Sets the Amazon domain, currency, and request location. */
  country?: string;
  /** Accepted and ignored: best-seller lists are read without a delivery postcode, at the usual rate. */
  zip_code?: string;
};

export type AmazonBestsellersResponse = {
  /** Always "amazon". */
  engine: "amazon";
  /** Always "ecommerce". */
  family: "ecommerce";
  /** The request as resolved, with defaults filled in. */
  query: {
    category: string;
    node_id: string | null;
    page: number;
    country: "us" | "gb" | "ca" | "au" | "in" | "de" | "es" | "nl" | "be" | "jp" | (string & {});
    /** The delivery location prices and delivery are for. */
    zip_code: string | null;
  };
  /** The ranking: name, category, node_id. */
  category: {
    name: string | null;
    category: string;
    node_id: string | null;
  };
  /** Rankings one level down: name, category, node_id. */
  subcategories: Array<{
    name: string;
    category: string;
    node_id: string | null;
  }>;
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    rank: number;
    asin: string;
    title: string;
    /** Absolute URL. */
    url: string;
    /** The price as the page prints it. */
    price_text: string | null;
    price: number | null;
    /** ISO 4217 code, such as USD. */
    currency: string | null;
    rating: number | null;
    ratings_count: number | null;
    image_url: string | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type AmazonCategoriesParams = {
  /** Department slug. Omit for the top level. */
  category?: string;
  /** Subcategory node. Needs `category`. */
  node_id?: string;
  /** Marketplace: `us` (default), `gb`, `ca`, `au`, `in`, `de`, `es`, `nl`, `be`, or `jp`. Sets the Amazon domain, currency, and request location. */
  country?: string;
  /** Accepted and ignored: best-seller lists are read without a delivery postcode, at the usual rate. */
  zip_code?: string;
};

export type AmazonCategoriesResponse = {
  /** Always "amazon". */
  engine: "amazon";
  /** Always "ecommerce". */
  family: "ecommerce";
  /** The request as resolved, with defaults filled in. */
  query: {
    category: string | null;
    node_id: string | null;
    country: "us" | "gb" | "ca" | "au" | "in" | "de" | "es" | "nl" | "be" | "jp" | (string & {});
    /** The delivery location prices and delivery are for. */
    zip_code: string | null;
  };
  /** The node listed: name, category, node_id. All null at the top level. */
  parent: {
    name: string | null;
    category: string | null;
    node_id: string | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    name: string;
    category: string;
    node_id: string | null;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: string | null;
};

export type ApSearchParams = {
  /** Site search. Omit for a section or topic hub. Do not send `section` or `topic` with `q`. */
  q?: string;
  /** `world-news` (default), `us-news`, `politics`, `business`, `technology`, `science`, `health`, `sports`, `entertainment`, `oddities`, `lifestyle`, `climate-and-environment`, or `religion`. */
  section?: string;
  /** `apnews.com/hub/` slug. Mutually exclusive with `section` and `q`. */
  topic?: string;
  /** With `q`: `relevance`, `newest`, or `oldest`. */
  sort?: string;
  /** With `q` only; a section or topic hub is one page. Page to open, 1 to 20. Default 1. Send `page` or `cursor`, not both. */
  page?: number;
  /** With `q` only; a section or topic hub is one page. `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type ApSearchResponse = {
  /** Always "ap". */
  engine: "ap";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string | null;
    sort: "relevance" | "newest" | "oldest" | (string & {}) | null;
    section: "world-news" | "us-news" | "politics" | "business" | "technology" | "science" | "health" | "sports" | "entertainment" | "oddities" | "lifestyle" | "climate-and-environment" | "religion" | (string & {}) | null;
    topic: string | null;
    page: number;
  };
  /** title and url of the page that was read. */
  listing: {
    title: string | null;
    /** Absolute URL. */
    url: string;
  };
  /** Always "news". */
  family: "news";
  /** Length of results[]. */
  count: number;
  /** Search hits for q. Null on a section or topic hub. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** 1-based rank across pages (page 2 of a 10-per-page search starts at 11). */
    position: number;
    /** The publisher's id for the article, when the listing has one. */
    article_id: string | null;
    /** Headline from the listing page. */
    title: string;
    /** Canonical article URL. Pass it to the same API's /article endpoint. */
    url: string;
    /** Standfirst or teaser on the card. */
    summary: string | null;
    /** ISO-8601 publish time. */
    published_at: string | null;
    /** ISO-8601 time of the last update. */
    updated_at: string | null;
    /** Section label on the card. */
    section: string | null;
    /** Kicker or subsection on the card. */
    kicker: string | null;
    /** name and url. Empty when the listing has no byline. */
    authors: Array<{
      name: string;
      url: string | null;
    }>;
    /** url, caption, credit. */
    image: {
      /** Absolute URL. */
      url: string;
      caption: string | null;
      credit: string | null;
    } | null;
    /** Usually article. */
    content_type: string;
    /** Null when the listing does not say. */
    premium: boolean | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type ApArticleParams = {
  /** Article URL, usually a `url` from a search result on this API. */
  url: string;
};

export type ApArticleResponse = {
  /** Always "ap". */
  engine: "ap";
  /** Always "news". */
  family: "news";
  /** The request as resolved, with defaults filled in. */
  query: {
    /** Absolute URL. */
    url: string;
  };
  /** The story. */
  article: {
    article_id: string | null;
    title: string;
    description: string | null;
    /** Absolute URL. */
    url: string;
    language: string | null;
    authors: Array<{
      name: string;
      url: string | null;
    }>;
    published_at: string | null;
    updated_at: string | null;
    section: string | null;
    subsection: string | null;
    tags: Array<string>;
    image: {
      /** Absolute URL. */
      url: string;
      caption: string | null;
      credit: string | null;
    } | null;
    highlights: Array<string>;
    paragraphs: Array<string>;
    words_count: number;
    reading_time_minutes: number;
    /** free: no wall. metered: a free-article meter or registration wall. premium: subscribers only. */
    access: "free" | "metered" | "premium" | (string & {});
    /** True when the page carried only part of the story (paywall or meter). */
    body_truncated: boolean;
    related: Array<{
      title: string;
      /** Absolute URL. */
      url: string;
    }>;
  };
};

export type BloombergSearchParams = {
  /** Site search. Omit for a section rail. Send `q` or `section`, not both. */
  q?: string;
  /** `latest` (default), `markets`, `economics`, `technology`, `politics`, `industries`, `finance`, `wealth`, `pursuits`, `green`, `crypto`, `ai`, `opinion`, `businessweek`, `deals`, or `citylab`. */
  section?: string;
  /** With `q`: `relevance`, `newest`, or `oldest`. */
  sort?: string;
  /** With `q`: `article`, `video`, `audio`, `graphics`, or `businessweek`. */
  type?: string;
  /** With `q`: `1d`, `1w`, or `1m`. */
  time?: string;
  /** With `q`: page to open, 1 to 50. Default 1. A section rail pages by `cursor` only. Send `page` or `cursor`, not both. */
  page?: number;
  /** `next_cursor` from the previous response, to open the next page of a search or a section rail. */
  cursor?: string;
};

export type BloombergSearchResponse = {
  /** Always "bloomberg". */
  engine: "bloomberg";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string | null;
    section: "latest" | "markets" | "economics" | "technology" | "politics" | "industries" | "finance" | "wealth" | "pursuits" | "green" | "crypto" | "ai" | "opinion" | "businessweek" | "deals" | "citylab" | (string & {}) | null;
    sort: "relevance" | "newest" | "oldest" | (string & {}) | null;
    type: "article" | "video" | "audio" | "graphics" | "businessweek" | (string & {}) | null;
    time: "1d" | "1w" | "1m" | (string & {}) | null;
    /** Search pages are numbered; a section listing pages by cursor only, so its page is null. */
    page: number | null;
  };
  /** title and url of the page that was read. */
  listing: {
    title: string | null;
    /** Absolute URL. */
    url: string;
  };
  /** Always "news". */
  family: "news";
  /** Length of results[]. */
  count: number;
  /** Search hits for q. Null on a section rail. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** 1-based rank across pages (page 2 of a 10-per-page search starts at 11). */
    position: number;
    /** The publisher's id for the article, when the listing has one. */
    article_id: string | null;
    /** Headline from the listing page. */
    title: string;
    /** Canonical article URL. Pass it to the same API's /article endpoint. */
    url: string;
    /** Standfirst or teaser on the card. */
    summary: string | null;
    /** ISO-8601 publish time. */
    published_at: string | null;
    /** ISO-8601 time of the last update. */
    updated_at: string | null;
    /** Section label on the card. */
    section: string | null;
    /** Kicker or subsection on the card. */
    kicker: string | null;
    /** name and url. Empty when the listing has no byline. */
    authors: Array<{
      name: string;
      url: string | null;
    }>;
    /** url, caption, credit. */
    image: {
      /** Absolute URL. */
      url: string;
      caption: string | null;
      credit: string | null;
    } | null;
    /** Usually article. */
    content_type: string;
    /** Null when the listing does not say. */
    premium: boolean | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type BloombergArticleParams = {
  /** Article URL, usually a `url` from a search result on this API. */
  url: string;
};

export type BloombergArticleResponse = {
  /** Always "bloomberg". */
  engine: "bloomberg";
  /** Always "news". */
  family: "news";
  /** The request as resolved, with defaults filled in. */
  query: {
    /** Absolute URL. */
    url: string;
  };
  /** The story. */
  article: {
    article_id: string | null;
    title: string;
    description: string | null;
    /** Absolute URL. */
    url: string;
    language: string | null;
    authors: Array<{
      name: string;
      url: string | null;
    }>;
    published_at: string | null;
    updated_at: string | null;
    section: string | null;
    subsection: string | null;
    tags: Array<string>;
    image: {
      /** Absolute URL. */
      url: string;
      caption: string | null;
      credit: string | null;
    } | null;
    highlights: Array<string>;
    paragraphs: Array<string>;
    words_count: number;
    reading_time_minutes: number;
    /** free: no wall. metered: a free-article meter or registration wall. premium: subscribers only. */
    access: "free" | "metered" | "premium" | (string & {});
    /** True when the page carried only part of the story (paywall or meter). */
    body_truncated: boolean;
    related: Array<{
      title: string;
      /** Absolute URL. */
      url: string;
    }>;
  };
};

export type ContactsParams = {
  /** The site, as `stripe.com` or a full URL; the path is ignored. Public hostnames only: IP addresses and localhost are rejected. */
  domain: string;
  /** Pages to read at most, the home page included. 1 to 8, default 5. */
  pages?: number;
  /** `true` to keep only emails on the site's own domain. Default `false`. */
  match_email_domain?: boolean;
};

export type ContactsResponse = {
  /** Always "contacts". */
  engine: "contacts";
  /** Always "web". */
  family: "web";
  /** The request as resolved, with defaults filled in. */
  query: {
    domain: string;
    /** Pages crawled at most, the home page included. */
    pages: number;
    match_email_domain: boolean;
  };
  /** The host read. */
  domain: string;
  /** The home page, after redirects. */
  url: string;
  pages: Array<{
    url: string;
    type: "home" | "contact" | "imprint" | "about" | "team" | "support" | "privacy" | (string & {});
  }>;
  /** name, legal_name, description, logo, favicon, founded, country (ISO 3166-1 alpha-2), and language; each null when the site does not say. */
  company: {
    name: string | null;
    legal_name: string | null;
    description: string | null;
    logo: string | null;
    favicon: string | null;
    founded: string | null;
    country: string | null;
    language: string | null;
  };
  emails: Array<{
    value: string;
    /** generic: a role inbox such as info@ or sales@; personal: a named person's. */
    type: "generic" | "personal" | (string & {});
    /** The email's domain is the site's own. */
    domain_match: boolean;
    /** The crawled pages the value was found on. */
    sources: Array<string>;
  }>;
  phones: Array<{
    /** E.164, when the number and the site's country make it certain. */
    e164: string | null;
    /** As the site prints it. */
    raw: string;
    type: "phone" | "fax" | (string & {});
    /** ISO 3166-1 alpha-2. */
    country: string | null;
    /** The crawled pages the value was found on. */
    sources: Array<string>;
  }>;
  social: Array<{
    network: string;
    handle: string;
    url: string;
    /** The crawled pages the value was found on. */
    sources: Array<string>;
  }>;
  addresses: Array<{
    name: string | null;
    street: string | null;
    locality: string | null;
    region: string | null;
    postal_code: string | null;
    country: string | null;
    formatted: string;
    /** The crawled pages the value was found on. */
    sources: Array<string>;
  }>;
  people: Array<{
    name: string;
    job_title: string | null;
    email: string | null;
    phone: string | null;
    /** The crawled pages the value was found on. */
    sources: Array<string>;
  }>;
};

export type DomainParams = {
  /** Public domain or website URL, such as `stripe.com` or `https://stripe.com`. */
  domain: string;
};

export type DomainResponse = {
  /** Always "domain". */
  engine: "domain";
  /** Always "web". */
  family: "web";
  /** The request as resolved, with defaults filled in. */
  query: {
    domain: string;
  };
  domain: {
    domain: string;
    dns: {
      a: Array<string>;
      aaaa: Array<string>;
      mx: Array<{
        exchange: string;
        priority: number;
      }>;
      ns: Array<string>;
      spf: string | null;
      dmarc: string | null;
    };
    providers: {
      email: string | null;
      dns: string | null;
      hosting: string | null;
    };
    registration: {
      registrar: string | null;
      created_at: string | null;
      updated_at: string | null;
      expires_at: string | null;
      statuses: Array<string>;
    } | null;
    site: {
      reachable: boolean;
      status: number | null;
      final_url: string | null;
      title: string | null;
      description: string | null;
      language: string | null;
      has_robots_txt: boolean;
      has_sitemap_xml: boolean;
      has_llms_txt: boolean;
      technologies: Array<string>;
    };
  };
};

export type FacebookPageParams = {
  /** The Page's or profile's username, such as `NASA`, its numeric id, or a facebook.com link to it. */
  page: string;
};

export type FacebookPageResponse = {
  /** Always "facebook". */
  engine: "facebook";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    page: string;
  };
  page: {
    /** The profile's id: facebook.com/<profile_id> opens it. */
    profile_id: string;
    /** The Page's id, as the Ad Library knows it (the ads endpoint's page_id). Null for a person's profile. */
    page_id: string | null;
    name: string;
    /** Absolute URL. */
    url: string;
    /** A Page (a brand, a business, a public figure's page) or a person's profile. */
    type: "page" | "profile" | (string & {});
    /** "Government organization", "Burger restaurant". */
    category: string | null;
    bio: string | null;
    verified: boolean;
    /** As Facebook shows it: exact below 10,000, then rounded ("28M"). */
    followers_count: number | null;
    following_count: number | null;
    avatar: string | null;
    cover_photo: string | null;
    email: string | null;
    phone: string | null;
    address: string | null;
    websites: Array<string>;
    /** Instagram, X, YouTube and the rest, as the intro lists them. */
    social_links: Array<{
      platform: string;
      /** Absolute URL. */
      url: string;
    }>;
    /** "$$", as the intro shows it. */
    price_range: string | null;
    /** Share of reviewers who recommend the business, and how many reviewed it. */
    rating: {
      recommend_percent: number | null;
      reviews_count: number | null;
    } | null;
    /** The intro's other lines: "Founder and CEO at Meta", "Lives in Palo Alto, California". */
    intro: Array<string>;
    /** The newest post, pinned posts aside. */
    latest_post: {
      post_id: string;
      url: string | null;
      text: string | null;
      published_at: string | null;
      /** One entry per photo or video; an album has one per item shown. */
      media: Array<{
        type: "photo" | "video" | (string & {});
        /** The photo, or the video's thumbnail. */
        image: string | null;
        video_url: string | null;
        width: number | null;
        height: number | null;
      }>;
      /** Photos and videos attached, an album's whole count. */
      media_count: number;
      /** A shared link's address and title. */
      link: {
        /** Absolute URL. */
        url: string;
        title: string | null;
      } | null;
      reactions_count: number | null;
      /** "Like", "Love", and the rest, most first. */
      top_reactions: Array<{
        name: string;
        count: number;
      }>;
      comments_count: number | null;
      shares_count: number | null;
      video_views_count: number | null;
      author: {
        profile_id: string;
        name: string;
        url: string | null;
      };
      /** The post this one shares, as it shows inside it; null when it shares none. A share with nothing added has null text of its own. */
      shared_post: {
        post_id: string;
        url: string | null;
        text: string | null;
        media: Array<{
          type: "photo" | "video" | (string & {});
          /** The photo, or the video's thumbnail. */
          image: string | null;
          video_url: string | null;
          width: number | null;
          height: number | null;
        }>;
        media_count: number;
        link: {
          /** Absolute URL. */
          url: string;
          title: string | null;
        } | null;
        author: {
          profile_id: string;
          name: string;
          url: string | null;
        };
      } | null;
    } | null;
  };
};

export type FacebookPostsParams = {
  /** The Page's or profile's username, such as `NASA`, its numeric id, or a facebook.com link to it. */
  page: string;
  /** Only posts published at or after this date (`2026-11-01`, from midnight UTC) or time (`2026-11-01T09:00:00Z`). Pinned posts older than it are dropped too. Paging stops once a page reaches older ones (next_cursor is null), so a pull of what is new since your last run ends by itself. A call costs the same with it. */
  newer_than?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type FacebookPostsResponse = {
  /** Always "facebook". */
  engine: "facebook";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    page: string;
    /** Only items published at or after this time (ISO 8601, UTC) came back; null when unset. */
    newer_than: string | null;
  };
  /** Whose posts these are: profile_id, name, url. */
  page: {
    profile_id: string;
    name: string;
    /** Absolute URL. */
    url: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Place in the timeline, newest first, from 1, counting on across pages. */
    position: number;
    /** Facebook's id for the post; url is its link. */
    post_id: string;
    url: string | null;
    /** The post's text; null for a post with none. */
    text: string | null;
    /** When it was posted, ISO 8601 UTC. */
    published_at: string | null;
    /** Each photo or video shown: type, image, video_url, width, height. media_count counts an album's whole. */
    media: Array<{
      type: "photo" | "video" | (string & {});
      /** The photo, or the video's thumbnail. */
      image: string | null;
      video_url: string | null;
      width: number | null;
      height: number | null;
    }>;
    /** Photos and videos attached, an album's whole count. */
    media_count: number;
    /** A shared link or event: url, title. */
    link: {
      /** Absolute URL. */
      url: string;
      title: string | null;
    } | null;
    /** All reactions; top_reactions splits them by type (Like, Love, Care, Haha, Wow, Sad, Angry), most first. */
    reactions_count: number | null;
    /** "Like", "Love", and the rest, most first. */
    top_reactions: Array<{
      name: string;
      count: number;
    }>;
    /** Comments, exact. shares_count is the share count. */
    comments_count: number | null;
    shares_count: number | null;
    /** A video's views when Facebook shows them. */
    video_views_count: number | null;
    /** profile_id, name, url. */
    author: {
      profile_id: string;
      name: string;
      url: string | null;
    };
    /** The post a share shows: post_id, url, text, media, media_count, link, author. A share with nothing added has null text of its own. */
    shared_post: {
      post_id: string;
      url: string | null;
      text: string | null;
      media: Array<{
        type: "photo" | "video" | (string & {});
        /** The photo, or the video's thumbnail. */
        image: string | null;
        video_url: string | null;
        width: number | null;
        height: number | null;
      }>;
      media_count: number;
      link: {
        /** Absolute URL. */
        url: string;
        title: string | null;
      } | null;
      author: {
        profile_id: string;
        name: string;
        url: string | null;
      };
    } | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type FacebookCommentsParams = {
  /** A link to the post or photo, such as `https://www.facebook.com/NASA/posts/pfbid0…`. Posts returns it as results[].url. */
  post: string;
};

export type FacebookCommentsResponse = {
  /** Always "facebook". */
  engine: "facebook";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    /** The post's URL, as read. */
    post: string;
  };
  /** The post itself, shaped as a Posts result: text, media, reactions, comments_count, author. */
  post: {
    post_id: string;
    url: string | null;
    text: string | null;
    published_at: string | null;
    /** One entry per photo or video; an album has one per item shown. */
    media: Array<{
      type: "photo" | "video" | (string & {});
      /** The photo, or the video's thumbnail. */
      image: string | null;
      video_url: string | null;
      width: number | null;
      height: number | null;
    }>;
    /** Photos and videos attached, an album's whole count. */
    media_count: number;
    /** A shared link's address and title. */
    link: {
      /** Absolute URL. */
      url: string;
      title: string | null;
    } | null;
    reactions_count: number | null;
    /** "Like", "Love", and the rest, most first. */
    top_reactions: Array<{
      name: string;
      count: number;
    }>;
    comments_count: number | null;
    shares_count: number | null;
    video_views_count: number | null;
    author: {
      profile_id: string;
      name: string;
      url: string | null;
    };
    /** The post this one shares, as it shows inside it; null when it shares none. A share with nothing added has null text of its own. */
    shared_post: {
      post_id: string;
      url: string | null;
      text: string | null;
      media: Array<{
        type: "photo" | "video" | (string & {});
        /** The photo, or the video's thumbnail. */
        image: string | null;
        video_url: string | null;
        width: number | null;
        height: number | null;
      }>;
      media_count: number;
      link: {
        /** Absolute URL. */
        url: string;
        title: string | null;
      } | null;
      author: {
        profile_id: string;
        name: string;
        url: string | null;
      };
    } | null;
  };
  /** Length of results[]. */
  count: number;
  /** Comments on the post, replies included, as Facebook counts them. results holds the ten or so most relevant. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Place in Facebook's "most relevant" order, from 1. */
    position: number;
    /** Facebook's id for the comment; url opens the post at it. */
    comment_id: string;
    /** The comment's permalink. */
    url: string | null;
    /** Who wrote it: profile_id, name, url, avatar. */
    author: {
      profile_id: string;
      name: string;
      /** Null for a person whose profile Facebook does not link. */
      url: string | null;
      avatar: string | null;
    };
    /** The comment's text; null for a comment that is only a photo or sticker. */
    text: string | null;
    /** A photo or GIF attached to the comment. */
    image: string | null;
    /** When it was written, ISO 8601 UTC. */
    published_at: string | null;
    /** Reactions on the comment. */
    reactions_count: number | null;
    /** Replies to it. Their text is not read. */
    replies_count: number | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: null;
};

export type FacebookPostParams = {
  /** A link to the post or photo, such as `https://www.facebook.com/NASA/posts/pfbid0…`. Posts returns it as results[].url. */
  post: string;
};

export type FacebookPostResponse = {
  /** Always "facebook". */
  engine: "facebook";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    /** The post's URL, as read. */
    post: string;
  };
  /** Shaped as a Posts result: post_id, url, text, published_at, media, media_count, link, reactions_count, top_reactions, comments_count, shares_count, video_views_count, author, shared_post. */
  post: {
    post_id: string;
    url: string | null;
    text: string | null;
    published_at: string | null;
    /** One entry per photo or video; an album has one per item shown. */
    media: Array<{
      type: "photo" | "video" | (string & {});
      /** The photo, or the video's thumbnail. */
      image: string | null;
      video_url: string | null;
      width: number | null;
      height: number | null;
    }>;
    /** Photos and videos attached, an album's whole count. */
    media_count: number;
    /** A shared link's address and title. */
    link: {
      /** Absolute URL. */
      url: string;
      title: string | null;
    } | null;
    reactions_count: number | null;
    /** "Like", "Love", and the rest, most first. */
    top_reactions: Array<{
      name: string;
      count: number;
    }>;
    comments_count: number | null;
    shares_count: number | null;
    video_views_count: number | null;
    author: {
      profile_id: string;
      name: string;
      url: string | null;
    };
    /** The post this one shares, as it shows inside it; null when it shares none. A share with nothing added has null text of its own. */
    shared_post: {
      post_id: string;
      url: string | null;
      text: string | null;
      media: Array<{
        type: "photo" | "video" | (string & {});
        /** The photo, or the video's thumbnail. */
        image: string | null;
        video_url: string | null;
        width: number | null;
        height: number | null;
      }>;
      media_count: number;
      link: {
        /** Absolute URL. */
        url: string;
        title: string | null;
      } | null;
      author: {
        profile_id: string;
        name: string;
        url: string | null;
      };
    } | null;
  };
};

export type FacebookReelsParams = {
  /** A page or profile: a username such as `natgeo`, a numeric id, or a link to it. */
  page: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type FacebookReelsResponse = {
  /** Always "facebook". */
  engine: "facebook";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    page: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** The reel's video id: facebook.com/reel/<reel_id> opens it. */
    reel_id: string;
    /** The reel's page. */
    url: string;
    /** The caption. */
    text: string | null;
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** Length in milliseconds. */
    duration_ms: number | null;
    /** The cover image. */
    cover: string | null;
    /** The video file. */
    video_url: string | null;
    /** Views; null where Facebook shows none. */
    views_count: number | null;
    /** Likes; null where Facebook shows none. */
    likes_count: number | null;
    /** Comments; null where Facebook shows none. */
    comments_count: number | null;
    /** Shares; null where Facebook shows none. */
    shares_count: number | null;
    /** profile_id, name, url. */
    author: {
      profile_id: string;
      name: string;
      url: string | null;
    };
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type GlassdoorJobsParams = {
  /** Keyword Glassdoor searches over job titles. */
  q: string;
  /** City or region. Mapped to Glassdoor's `locKeyword`. */
  location?: string;
  /** `remote`, `hybrid`, or `onsite`. `remote` adds Glassdoor’s remote filter. */
  workplace_type?: string;
  /** `full_time`, `part_time`, `contract`, `internship`, or `temporary`. */
  job_type?: string;
  /** `1d`, `3d`, `7d`, or `14d`. */
  posted?: string;
  /** Page to open, 1 to 10. Default 1. Send `page` or `cursor`, not both. */
  page?: number;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type GlassdoorJobsResponse = {
  /** Always "glassdoor". */
  engine: "glassdoor";
  /** Always "jobs". */
  family: "jobs";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    location: string | null;
    workplace_type: "remote" | "hybrid" | "onsite" | (string & {}) | null;
    job_type: "full_time" | "part_time" | "contract" | "internship" | "temporary" | (string & {}) | null;
    posted: "1d" | "3d" | "7d" | "14d" | (string & {}) | null;
    page: number;
  };
  /** Length of results[]. */
  count: number;
  /** Jobs Glassdoor matched for the search, from the results heading. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** 1-based rank across pages. */
    position: number;
    job_id: string;
    title: string;
    company: string;
    location: string | null;
    workplace_type: "remote" | "hybrid" | "onsite" | (string & {}) | null;
    /** As Glassdoor words it, such as Full-time. */
    job_type: string | null;
    /** The pay as the card shows it. */
    salary_text: string | null;
    salary: {
      min: number | null;
      max: number | null;
      /** Only boards that publish a midpoint fill this. */
      median: number | null;
      /** ISO 4217 code, such as USD. */
      currency: string | null;
      period: "year" | "month" | "week" | "day" | "hour" | (string & {}) | null;
      source: "employer" | "estimated" | (string & {}) | null;
    } | null;
    /** The employer's overall rating, 1 to 5. */
    rating: number | null;
    /** The card's age label, such as 7d. */
    posted_age: string | null;
    /** The day it was posted, from Glassdoor's age in days (midnight UTC). */
    posted_at: string | null;
    snippet: string | null;
    skills: Array<string>;
    employer_id: string | null;
    company_logo: string | null;
    easy_apply: boolean | null;
    /** Absolute URL. */
    url: string;
    /** Absolute URL. */
    apply_url: string;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type GlassdoorJobParams = {
  /** Numeric Glassdoor job listing id, from a search result. */
  job_id: string;
};

export type GlassdoorJobResponse = {
  /** Always "glassdoor". */
  engine: "glassdoor";
  /** Always "jobs". */
  family: "jobs";
  /** The request as resolved, with defaults filled in. */
  query: {
    job_id: string;
  };
  /** The listing. */
  job: {
    job_id: string;
    title: string;
    company: string;
    location: string | null;
    workplace_type: "remote" | "hybrid" | "onsite" | (string & {}) | null;
    remote: boolean;
    salary_text: string | null;
    salary: {
      min: number | null;
      max: number | null;
      /** Only boards that publish a midpoint fill this. */
      median: number | null;
      /** ISO 4217 code, such as USD. */
      currency: string | null;
      period: "year" | "month" | "week" | "day" | "hour" | (string & {}) | null;
      source: "employer" | "estimated" | (string & {}) | null;
    } | null;
    job_type: string | null;
    posted_at: string | null;
    valid_through: string | null;
    company_logo: string | null;
    company_url: string | null;
    industry: string | null;
    education: string | null;
    experience_months: number | null;
    skills: Array<string>;
    coordinates: {
      latitude: number;
      longitude: number;
    } | null;
    direct_apply: boolean | null;
    /** Absolute URL. */
    url: string;
    /** Absolute URL. */
    apply_url: string;
    /** Bullet points grouped by the heading they sit under in the description. */
    highlights: {
      qualifications: Array<string>;
      responsibilities: Array<string>;
      benefits: Array<string>;
    };
    /** The description, one paragraph or bullet per entry. */
    paragraphs: Array<string>;
  };
};

export type GlassdoorCompaniesParams = {
  /** Company name, up to 100 characters. */
  q: string;
};

export type GlassdoorCompaniesResponse = {
  /** Always "glassdoor". */
  engine: "glassdoor";
  /** Always "companies". */
  family: "companies";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    employer_id: string;
    name: string;
    /** Feeds the slug parameter. Glassdoor rejects a URL whose slug differs. */
    slug: string;
    logo: string | null;
    rating: number | null;
    reviews_count: number | null;
    salaries_count: number | null;
    jobs_count: number | null;
    /** Absolute URL. */
    url: string;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type GlassdoorCompanyParams = {
  /** A link to the company on any Glassdoor page: Overview, Reviews, Salaries, Jobs, Interviews, or a review. Send it in place of `employer_id` and `slug`. */
  url?: string;
  /** Numeric Glassdoor employer id from company search. Required with `slug` unless `url` is sent. */
  employer_id?: string;
  /** Case-sensitive company slug from company search. Required with `employer_id` unless `url` is sent. */
  slug?: string;
};

export type GlassdoorCompanyResponse = {
  /** Always "glassdoor". */
  engine: "glassdoor";
  /** Always "companies". */
  family: "companies";
  /** The request as resolved, with defaults filled in. */
  query: {
    employer_id: string;
    slug: string;
  };
  /** The employer, its ratings, and its newest reviews. */
  company: {
    employer_id: string;
    name: string;
    legal_name: string | null;
    slug: string;
    logo: string | null;
    website: string | null;
    headquarters: string | null;
    /** Employee count as Glassdoor words it. */
    size: string | null;
    industry: string | null;
    sector: string | null;
    description: string | null;
    ratings: {
      /** 1 to 5. */
      overall: number | null;
      /** 1 to 5. */
      career_opportunities: number | null;
      /** 1 to 5. */
      compensation_and_benefits: number | null;
      /** 1 to 5. */
      culture_and_values: number | null;
      /** 1 to 5. */
      diversity_and_inclusion: number | null;
      /** 1 to 5. */
      senior_management: number | null;
      /** 1 to 5. */
      work_life_balance: number | null;
      /** Percent of reviewers, 0 to 100. */
      recommend_to_friend_percent: number | null;
      /** Percent of reviewers, 0 to 100. */
      ceo_approval_percent: number | null;
      /** Percent of reviewers, 0 to 100. */
      business_outlook_percent: number | null;
    };
    ceo: {
      name: string;
      title: string | null;
      photo: string | null;
    } | null;
    rating_distribution: {
      overall: Array<{
        stars: number;
        reviews_count: number;
        percent: number;
      }> | null;
      career_opportunities: Array<{
        stars: number;
        reviews_count: number;
        percent: number;
      }> | null;
      compensation_and_benefits: Array<{
        stars: number;
        reviews_count: number;
        percent: number;
      }> | null;
      culture_and_values: Array<{
        stars: number;
        reviews_count: number;
        percent: number;
      }> | null;
      diversity_and_inclusion: Array<{
        stars: number;
        reviews_count: number;
        percent: number;
      }> | null;
      senior_management: Array<{
        stars: number;
        reviews_count: number;
        percent: number;
      }> | null;
      work_life_balance: Array<{
        stars: number;
        reviews_count: number;
        percent: number;
      }> | null;
      recommend_to_friend: Array<{
        answer: "recommend" | "not_recommend" | (string & {});
        reviews_count: number;
        percent: number;
      }> | null;
    };
    reviews_count: number | null;
    rated_reviews_count: number | null;
    salaries_count: number | null;
    /** The newest reviews the profile shows, usually three. */
    latest_reviews: Array<{
      review_id: string;
      title: string | null;
      pros: string | null;
      cons: string | null;
      advice: string | null;
      /** 1 to 5. */
      rating: number | null;
      ratings: {
        /** 1 to 5. */
        career_opportunities: number | null;
        /** 1 to 5. */
        compensation_and_benefits: number | null;
        /** 1 to 5. */
        culture_and_values: number | null;
        /** 1 to 5. */
        diversity_and_inclusion: number | null;
        /** 1 to 5. */
        senior_management: number | null;
        /** 1 to 5. */
        work_life_balance: number | null;
      };
      job_title: string | null;
      location: string | null;
      employment_status: string | null;
      current_employee: boolean | null;
      helpful_votes_count: number | null;
      employer_responded: boolean;
      date: string | null;
    }>;
    /** Absolute URL. */
    url: string;
  };
};

export type GlassdoorSalariesParams = {
  /** A link to the company on any Glassdoor page: Overview, Reviews, Salaries, Jobs, Interviews, or a review. Send it in place of `employer_id` and `slug`. */
  url?: string;
  /** Numeric Glassdoor employer id from company search. Required with `slug` unless `url` is sent. */
  employer_id?: string;
  /** Case-sensitive company slug from company search. Required with `employer_id` unless `url` is sent. */
  slug?: string;
  /** A name or location_id from `locations[]`, such as `London` or `IS2280`. Omit for the employer's home country. */
  location?: string;
  /** Page to open, 1 to 20. Default 1. Send `page` or `cursor`, not both. */
  page?: number;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type GlassdoorSalariesResponse = {
  /** Always "glassdoor". */
  engine: "glassdoor";
  /** Always "companies". */
  family: "companies";
  /** The request as resolved, with defaults filled in. */
  query: {
    employer_id: string;
    slug: string;
    page: number;
    location: string | null;
  };
  /** employer_id and name. */
  employer: {
    employer_id: string;
    name: string | null;
  };
  /** Where the figures are for: the location asked for, else the employer's home country. */
  location: string | null;
  /** States and cities Glassdoor links from this page: location_id, name, type. Pass one as location. */
  locations: Array<{
    /** Glassdoor's location id, such as IS2280 (a state) or IC2671300 (a city). */
    location_id: string;
    name: string;
    type: "state" | "city" | (string & {});
  }>;
  /** Length of results[]. */
  count: number;
  /** Job titles with reported pay at this employer and location. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    job_title: string;
    job_title_id: string | null;
    salaries_count: number | null;
    currency: string | null;
    period: "year";
    base_pay: {
      p10: number | null;
      p25: number | null;
      p50: number | null;
      p75: number | null;
      p90: number | null;
    };
    total_pay: {
      p10: number | null;
      p25: number | null;
      p50: number | null;
      p75: number | null;
      p90: number | null;
    };
    last_reported_at: string | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type GoogleAdsAdsParams = {
  /** An advertiser id such as `AR16735076323512287233`, from Advertisers, or a link to the advertiser in the Center. Give it, `domain`, or both. */
  advertiser_id?: string;
  /** The site the ads lead to, such as `nike.com`; a link works too. */
  domain?: string;
  /** Ads shown in one country, ISO 3166-1 alpha-2 such as `US`. Default anywhere. */
  region?: string;
  /** `text`, `image`, or `video`. Default all. */
  format?: string;
  /** Ads shown on or after this day, `YYYY-MM-DD`, within the last year. Needs `to`. */
  from?: string;
  /** Ads shown on or before this day, `YYYY-MM-DD`, today at the latest. Needs `from`. */
  to?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type GoogleAdsAdsResponse = {
  /** Always "google_ads_transparency". */
  engine: "google_ads_transparency";
  /** Always "ads". */
  family: "ads";
  /** The request as resolved, with defaults filled in. */
  query: {
    advertiser_id: string | null;
    domain: string | null;
    /** ISO 3166-1 alpha-2; null is anywhere. */
    region: string | null;
    format: "text" | "image" | "video" | (string & {}) | null;
    from: string | null;
    to: string | null;
  };
  /** Length of results[]. */
  count: number;
  /** The lower end of the Center's count of matching ads. */
  total_results: number | null;
  /** { min, max }: the Center's count, which it gives as a range such as 8000 to 9000. */
  total_range: {
    min: number;
    max: number;
  } | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    /** The ad's id in the Center, CR followed by 20 digits. */
    creative_id: string;
    /** The ad in the Ads Transparency Center. */
    url: string;
    /** Who ran it, AR followed by 20 digits. */
    advertiser_id: string;
    /** The advertiser's verified name. */
    advertiser_name: string | null;
    /** `text`, `image`, or `video`, as the Center files it. Google keeps a text ad as a picture of it. */
    format: "text" | "image" | "video" | (string & {}) | null;
    /** When Google first showed it, ISO 8601 UTC. */
    first_shown_at: string | null;
    /** When Google last showed it, ISO 8601 UTC. */
    last_shown_at: string | null;
    /** The ad, or a picture of it, when the Center keeps one. */
    image: string | null;
    /** The picture's width, px. */
    width: number | null;
    /** The picture's height, px. */
    height: number | null;
    /** The script the Center draws a video or interactive ad with, when it keeps no picture. */
    preview_url: string | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type GoogleAdsAdvertisersParams = {
  /** An advertiser's name, or part of it. */
  q: string;
};

export type GoogleAdsAdvertisersResponse = {
  /** Always "google_ads_transparency". */
  engine: "google_ads_transparency";
  /** Always "ads". */
  family: "ads";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    /** AR followed by 20 digits; send it to Ads as advertiser_id. */
    advertiser_id: string;
    /** The advertiser's verified name. */
    name: string;
    /** Where the advertiser is based, ISO 3166-1 alpha-2. */
    country: string | null;
    /** { min, max }: how many ads the Center holds for it, as the range Google gives. */
    ads_count: {
      min: number;
      max: number;
    } | null;
    /** The advertiser's page in the Center. */
    url: string;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type GoogleAiModeParams = {
  /** The question, as a person would type it, up to 500 characters. */
  q: string;
  /** Two-letter country code the question is asked from, such as `us` or `gb`. Defaults to `us`. */
  country?: string;
};

export type GoogleAiModeResponse = {
  /** Always "google_ai_mode". */
  engine: "google_ai_mode";
  /** Always "ai". */
  family: "ai";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    country: string;
  };
  /** The reply and its sources. */
  answer: {
    text: string;
    citations: Array<{
      position: number;
      title: string | null;
      /** Null when the page names only the site, or a Google link did not resolve. */
      url: string | null;
      domain: string | null;
    }>;
  };
};

export type GoogleAiOverviewParams = {
  /** The question, as a person would type it, up to 500 characters. */
  q: string;
  /** Two-letter country code the question is asked from, such as `us` or `gb`. Defaults to `us`. */
  country?: string;
};

export type GoogleAiOverviewResponse = {
  /** Always "google_ai_overview". */
  engine: "google_ai_overview";
  /** Always "ai". */
  family: "ai";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    country: string;
  };
  /** The AI Overview, or null when Google showed none for the search. */
  answer: {
    text: string;
    citations: Array<{
      position: number;
      title: string | null;
      /** Null when the page names only the site, or a Google link did not resolve. */
      url: string | null;
      domain: string | null;
    }>;
  } | null;
};

export type GoogleMapsSearchParams = {
  /** What and where, as typed into Maps: `coffee in Austin TX`. */
  q: string;
  /** ISO 3166-1 alpha-2 country the search is made from. Default `us`. Results are in English. */
  country?: string;
  /** Center the map here. Send with `longitude`. */
  latitude?: number;
  /** Center the map here. Send with `latitude`. */
  longitude?: number;
  /** Map zoom 3 to 21 when `latitude` is set. Default 14. */
  zoom?: number;
  /** How many places to load, 1 to 120, and the most returned. Fewer come back when Google ends the list sooner. Default 20. */
  places?: number;
};

export type GoogleMapsSearchResponse = {
  /** Always "google_maps". */
  engine: "google_maps";
  /** Always "local". */
  family: "local";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    country: string;
    latitude: number | null;
    longitude: number | null;
    zoom: number | null;
    /** Places asked for, 1 to 120; null for one scroll of the list. */
    places: number | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    title: string;
    place_id: string | null;
    /** Maps feature id, e.g. 0x876c7435bf9c31b3:0xc3f2ee6ae4a3fedf. */
    data_id: string | null;
    /** The feature id's second half in decimal: the ?cid= in maps.google.com links. */
    cid: string | null;
    latitude: number | null;
    longitude: number | null;
    rating: number | null;
    reviews_count: number | null;
    category: string | null;
    price: string | null;
    address: string | null;
    /** As Maps words it, e.g. "Open · Closes 8 PM" or "Open 24 hours". */
    open_state: string | null;
    phone: string | null;
    website: string | null;
    description: string | null;
    wheelchair_accessible: boolean | null;
    action_links: Array<{
      label: string;
      /** Absolute URL. */
      url: string;
    }> | null;
    thumbnail: string | null;
    sponsored: boolean | null;
    url: string | null;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type GoogleMapsAreaParams = {
  /** The category, as typed into Maps, without a place name: `dentist`, `coffee`. */
  q: string;
  /** The square's center. Send with `longitude`. */
  latitude: number;
  /** The square's center. Send with `latitude`. */
  longitude: number;
  /** From the center to each side of the square, 0.5 to 20 km. Default 5: a 10 x 10 km square. */
  radius_km?: number;
  /** ISO 3166-1 alpha-2 country the search is made from. Default `us`. Results are in English. */
  country?: string;
};

export type GoogleMapsAreaResponse = {
  /** Always "google_maps". */
  engine: "google_maps";
  /** Always "local". */
  family: "local";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    country: string;
    latitude: number;
    longitude: number;
    /** Half the side of the square searched, km. */
    radius_km: number;
  };
  /** The square searched: north, south, east, west. Only places inside it are returned. */
  area: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  /** searched: map tiles searched, 1 to 21. failed: tiles that did not load, whose places are missing. */
  tiles: {
    /** Map tiles searched: 1, then 4 more for each tile whose list was full, up to 21. */
    searched: number;
    /** Tiles that did not load; their places are missing. */
    failed: number;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    title: string;
    place_id: string | null;
    /** Maps feature id, e.g. 0x876c7435bf9c31b3:0xc3f2ee6ae4a3fedf. */
    data_id: string | null;
    /** The feature id's second half in decimal: the ?cid= in maps.google.com links. */
    cid: string | null;
    latitude: number | null;
    longitude: number | null;
    rating: number | null;
    reviews_count: number | null;
    category: string | null;
    price: string | null;
    address: string | null;
    /** As Maps words it, e.g. "Open · Closes 8 PM" or "Open 24 hours". */
    open_state: string | null;
    phone: string | null;
    website: string | null;
    description: string | null;
    wheelchair_accessible: boolean | null;
    action_links: Array<{
      label: string;
      /** Absolute URL. */
      url: string;
    }> | null;
    thumbnail: string | null;
    sponsored: boolean | null;
    url: string | null;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type GoogleMapsPlaceParams = {
  /** Google place id, such as `ChIJszGcvzV0bIcR3_6j5Gru8sM`, from a search result or any Google Places source. */
  place_id: string;
  /** ISO 3166-1 alpha-2 country the page is loaded from. Default `us`. */
  country?: string;
};

export type GoogleMapsPlaceResponse = {
  /** Always "google_maps". */
  engine: "google_maps";
  /** Always "local". */
  family: "local";
  /** The request as resolved, with defaults filled in. */
  query: {
    place_id: string;
    country: string;
  };
  /** The business. Fields Google did not show are null or empty. */
  place: {
    /** The view of Maps Google served. The limited view leaves out review counts, the rating histogram, review topics, reviews, and most of the week's hours. */
    view: "full" | "limited" | (string & {});
    title: string;
    place_id: string | null;
    /** Maps feature id, e.g. 0x876c7435bf9c31b3:0xc3f2ee6ae4a3fedf. */
    data_id: string | null;
    /** The feature id's second half in decimal: the ?cid= in maps.google.com links. */
    cid: string | null;
    latitude: number | null;
    longitude: number | null;
    rating: number | null;
    reviews_count: number | null;
    rating_distribution: Array<{
      stars: number;
      reviews_count: number;
      percent: number;
    }> | null;
    category: string | null;
    price: string | null;
    address: string | null;
    located_in: string | null;
    plus_code: string | null;
    phone: string | null;
    /** E.164 from Google's tel: link, e.g. +17209947132. */
    phone_e164: string | null;
    website: string | null;
    hours: Array<{
      day: string;
      hours: string;
    }>;
    attributes: Array<string>;
    wheelchair_accessible: boolean | null;
    review_topics: Array<{
      topic: string;
      mentions: number;
    }>;
    reviews: Array<{
      review_id: string;
      author: string;
      author_url: string | null;
      local_guide: boolean;
      author_reviews_count: number | null;
      rating: number | null;
      /** Relative, as Google shows it: "a month ago". */
      date_text: string | null;
      /** When, counted back from date_text; estimated to published_precision. */
      published_at: string | null;
      published_precision: "minute" | "hour" | "day" | "week" | "month" | "year" | (string & {}) | null;
      text: string | null;
      owner_response: {
        text: string;
        /** Relative, as Google shows it: "a month ago". */
        date_text: string | null;
        /** When, counted back from date_text; estimated to published_precision. */
        published_at: string | null;
        published_precision: "minute" | "hour" | "day" | "week" | "month" | "year" | (string & {}) | null;
      } | null;
    }>;
    thumbnail: string | null;
    url: string | null;
  };
};

export type GoogleMapsContactsParams = {
  /** What to search Maps for: `dentist`, `plumber`, `coffee`. */
  q: string;
  /** Where, as text: a city and its country, such as `Denver, USA`. */
  location: string;
};

export type GoogleMapsContactsResponse = {
  /** Always "google_maps". */
  engine: "google_maps";
  /** Always "local". */
  family: "local";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    /** Where to search, as text: a city and its country. */
    location: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Rank in the Maps list, from 1. */
    position: number;
    /** The business name. */
    title: string;
    /** Google place id; send it to Place Details. */
    place_id: string | null;
    /** The ?cid= in maps.google.com links. */
    cid: string | null;
    /** Then longitude. */
    latitude: number | null;
    longitude: number | null;
    /** Average stars. */
    rating: number | null;
    /** Reviews on Maps. */
    reviews_count: number | null;
    /** The main category. */
    category: string | null;
    /** Every category the listing names. */
    categories: Array<string>;
    /** The full address. */
    address: string | null;
    /** The phone on the Maps listing. */
    phone: string | null;
    /** The website on the listing. */
    website: string | null;
    /** The website's domain. */
    domain: string | null;
    /** Emails found on the website, lowercased. */
    emails: Array<string>;
    /** Other phone numbers found on the website. */
    phones: Array<string>;
    /** Profiles linked from the website: network (facebook, instagram, linkedin, x, tiktok, youtube) and url. */
    social: Array<{
      network: string;
      /** Absolute URL. */
      url: string;
    }>;
    /** The place on Google Maps. */
    url: string | null;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type GoogleNewsParams = {
  /** Search query, run on Google Search's News tab. Omit for home, `topic`, or token listings. */
  q?: string;
  /** With `q`: `1h`, `1d`, `7d`, or `1y`. */
  when?: string;
  /** `HEADLINES`, `WORLD`, `NATION`, `BUSINESS`, `TECHNOLOGY`, `ENTERTAINMENT`, `SPORTS`, `SCIENCE`, or `HEALTH`. */
  topic?: string;
  /** Google News `/topics/<token>` from the listing. */
  topic_token?: string;
  /** Needs `topic_token` or `publication_token`. */
  section_token?: string;
  /** Full Coverage cluster from `results[].story.story_token`. */
  story_token?: string;
  /** Publisher page from `results[].source.publication_token`. */
  publication_token?: string;
  /** Geo section slug, e.g. `New York`. */
  location?: string;
  /** ISO 639-1. Default `en`. Edition language. */
  language?: string;
  /** ISO 3166-1 alpha-2. Default `us`. Edition country. */
  country?: string;
  /** With `q` only, about 10 results a page; a listing is one page. Page to open, 1 to 10. Default 1. Send `page` or `cursor`, not both. */
  page?: number;
  /** With `q` only, about 10 results a page; a listing is one page. `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type GoogleNewsResponse = {
  /** Always "google_news". */
  engine: "google_news";
  /** Always "news". */
  family: "news";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string | null;
    when: string | null;
    topic: "HEADLINES" | "WORLD" | "NATION" | "BUSINESS" | "TECHNOLOGY" | "ENTERTAINMENT" | "SPORTS" | "SCIENCE" | "HEALTH" | (string & {}) | null;
    topic_token: string | null;
    section_token: string | null;
    location: string | null;
    story_token: string | null;
    publication_token: string | null;
    language: string;
    country: string;
    page: number;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
  /** The page heading, such as World. Null on search. */
  title: string | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    title: string;
    /** Publisher URL, or the Google News link when Google only gives a token. */
    url: string;
    /** Absolute URL. */
    google_url: string;
    source: {
      name: string;
      domain: string | null;
      icon: string | null;
      /** Feeds the publication_token parameter. */
      publication_token: string | null;
    };
    /** ISO 8601, UTC. */
    published_at: string | null;
    image_url: string | null;
    authors: Array<string>;
    story: {
      title: string | null;
      /** Feeds the story_token parameter (Full Coverage). Some search storylines have none. */
      story_token: string | null;
    } | null;
    /** Other coverage Google groups under the same story. */
    related: Array<{
      title: string;
      /** Publisher URL, or the Google News link when Google only gives a token. */
      url: string;
      /** Absolute URL. */
      google_url: string;
      source: {
        name: string;
        domain: string | null;
        icon: string | null;
        /** Feeds the publication_token parameter. */
        publication_token: string | null;
      };
      /** ISO 8601, UTC. */
      published_at: string | null;
      image_url: string | null;
      authors: Array<string>;
    }>;
  }>;
  /** Sub-sections the page links to, with their section_token. */
  sections: Array<{
    title: string;
    section_token: string;
  }>;
  /** Topics the page links to, with their topic_token. */
  related_topics: Array<{
    title: string;
    topic_token: string;
  }>;
};

export type GoogleSearchParams = {
  /** Search query. Supports operators such as `site:`. */
  q: string;
  /** ISO 639-1 interface language. Default `en`. */
  language?: string;
  /** ISO 3166-1 alpha-2 country the search is made from. Default `us`. */
  country?: string;
  /** Google's time filter: `1h`, `1d`, `7d`, `1m`, or `1y` for results from the past hour, day, week, month, or year. */
  when?: string;
  /** Start of a custom date range, `YYYY-MM-DD`. Send from, to, or both, instead of when. */
  from?: string;
  /** End of a custom date range, `YYYY-MM-DD`. */
  to?: string;
  /** Page to open, 1 to 10. Default 1. Send `page` or `cursor`, not both. */
  page?: number;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type GoogleSearchResponse = {
  /** Always "google_search". */
  engine: "google_search";
  /** Always "search". */
  family: "search";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    language: string;
    country: string;
    /** Google's own time filter: the past hour, day, week, month, or year. */
    when: "1h" | "1d" | "7d" | "1m" | "1y" | (string & {}) | null;
    /** Custom range start, YYYY-MM-DD. */
    from: string | null;
    /** Custom range end, YYYY-MM-DD. */
    to: string | null;
    page: number;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** 1-based rank across pages (page 2 starts at 11). */
    position: number;
    /** Organic title. */
    title: string;
    /** Destination URL, resolved from Google's redirect link. */
    url: string;
    /** Site name Google shows, e.g. Wikipedia. */
    source: string | null;
    /** Breadcrumb shown on the SERP. Null on video results, which show views and age there. */
    displayed_url: string | null;
    /** Date Google prints before the snippet. */
    date: string | null;
    /** `date` as ISO 8601 UTC; an age is counted back from the request time. */
    published_at: string | null;
    published_precision: "minute" | "hour" | "day" | "week" | "month" | "year" | (string & {}) | null;
    /** SERP snippet text. */
    snippet: string | null;
    /** A video result's length, e.g. 10:42. Null on other results. */
    duration: string | null;
    /** Links under the result: { title, url }. */
    sitelinks: Array<{
      title: string;
      /** Absolute URL. */
      url: string;
    }> | null;
  }>;
  /** The panel beside the results: title, type, description, description_source, facts. */
  knowledge_graph: {
    title: string;
    type: string | null;
    description: string | null;
    description_source: {
      title: string;
      /** Absolute URL. */
      url: string;
    } | null;
    /** Each fact the panel lists, by its label. */
    facts: Record<string, string>;
  } | null;
  /** Google's AI Overview when the results page comes with one: text and sources[] ({ title, url }). Null otherwise. */
  ai_overview: {
    text: string;
    sources: Array<{
      title: string;
      /** Absolute URL. */
      url: string;
    }>;
  } | null;
  /** Questions in the People also ask box. */
  people_also_ask: Array<string> | null;
  /** Searches Google suggests at the bottom. */
  related_searches: Array<string> | null;
  /** The local pack: name, rating, reviews_count, price, type, address. */
  local_results: Array<{
    position: number;
    name: string;
    rating: number | null;
    reviews_count: number | null;
    price: string | null;
    type: string | null;
    address: string | null;
    snippet: string | null;
  }> | null;
  /** The video carousel: position, title, url, platform, channel, date, duration. */
  videos: Array<{
    position: number;
    title: string;
    /** Absolute URL. */
    url: string;
    platform: string | null;
    channel: string | null;
    date: string | null;
    /** `date` as ISO 8601 UTC; an age is counted back from the request time. */
    published_at: string | null;
    published_precision: "minute" | "hour" | "day" | "week" | "month" | "year" | (string & {}) | null;
    duration: string | null;
  }> | null;
};

export type GoogleTrendsParams = {
  /** One to five keywords, separated by commas, each 100 characters at most. */
  q: string;
  /** ISO 3166 country (`US`) or region (`US-CA`). Default worldwide. */
  geo?: string;
  /** `now 1-H`, `now 4-H`, `now 1-d`, `now 7-d`, `today 1-m`, `today 3-m`, `today 12-m`, `today 5-y`, `all`, or two dates such as `2024-01-01 2024-12-31` (from 2004). Default `today 12-m`. */
  date?: string;
  /** `web`, `images`, `news`, `shopping`, or `youtube`. Default `web`. */
  search_type?: string;
  /** A Trends category id, the `cat` in a trends.google.com explore link, such as `71` (Food & Drink) or `18` (Shopping). Interest is then counted within that category, which tells apart meanings of one word (apple the fruit, Apple the company). Default: every category. */
  category?: number;
};

export type GoogleTrendsResponse = {
  /** Always `google_trends`. */
  engine: "google_trends";
  /** Always `search`. */
  family: "search";
  /** The request as served: keywords[] (from q), geo (null for worldwide), date, search_type. */
  query: {
    keywords: Array<string>;
    geo: string | null;
    date: string;
    search_type: "web" | "images" | "news" | "shopping" | "youtube" | (string & {});
    /** Trends category id, such as 71 for Food & Drink; null for all categories. */
    category: number | null;
  };
  /** timeline[]: { time (period start, ISO 8601 UTC), label (as Trends prints it), partial (period still in progress), values[] }, and averages[] when Trends gives them (comparisons over a fixed range). Each values item is { keyword, value }: value 0 to 100, null where Trends has no data for that keyword. Null when Trends has too little data for the keywords; that call is not charged. */
  interest_over_time: {
    timeline: Array<{
      /** Start of the period as ISO 8601 UTC. */
      time: string;
      /** The period as Trends prints it, e.g. "Nov 30 – Dec 6, 2025". */
      label: string;
      /** True for a period still in progress, whose value can still change. */
      partial: boolean;
      values: Array<{
        keyword: string;
        /** 0 to 100; null where Trends has no data for this keyword. */
        value: number | null;
      }>;
    }>;
    /** Each keyword's average over the range, when Trends gives one (comparisons over a fixed range). */
    averages: Array<{
      keyword: string;
      /** 0 to 100; null where Trends has no data for this keyword. */
      value: number | null;
    }> | null;
  } | null;
  /** resolution (country worldwide, region within a country, metro, city) and regions[]: { geo_code, name, values[] }, highest first, regions without data left out. Each values item is { keyword, value }: value 0 to 100, null where Trends has no data for that keyword. */
  interest_by_region: {
    /** What a row is: countries worldwide, a country's regions, and so on. */
    resolution: "country" | "region" | "metro" | "city" | (string & {});
    /** Regions with data for any keyword, highest first. */
    regions: Array<{
      /** ISO 3166 code, e.g. "US" or "US-CA"; a metro code for metros. */
      geo_code: string;
      name: string;
      values: Array<{
        keyword: string;
        /** 0 to 100; null where Trends has no data for this keyword. */
        value: number | null;
      }>;
    }>;
  } | null;
  /** One entry per keyword Trends loaded: { keyword, top[], rising[] }, each query { query, value, breakout }. Top values are 0 to 100; rising values are growth in percent, and breakout is true where Trends shows Breakout (over 5,000%). A comparison of four or five keywords has entries for three or four of them. */
  related_queries: Array<{
    keyword: string;
    top: Array<{
      query: string;
      /** Top: 0 to 100 against the first query. Rising: growth in percent. */
      value: number;
      /** Rising only: Trends shows "Breakout" for growth over 5,000%. Always false in top. */
      breakout: boolean;
    }>;
    rising: Array<{
      query: string;
      /** Top: 0 to 100 against the first query. Rising: growth in percent. */
      value: number;
      /** Rising only: Trends shows "Breakout" for growth over 5,000%. Always false in top. */
      breakout: boolean;
    }>;
  }>;
};

export type IndeedJobsParams = {
  /** Job title or keyword. */
  q: string;
  /** The Indeed site to search, by ISO country code: `us` (default), `gb` (uk.indeed.com), `ca`, `au`, `in`, `de`, `fr`, `es`, `it`, `nl`, `ie`, `ch`, `sg`, `br`, or `jp`. Results and their links are that site's, in its language and currency. */
  country?: string;
  /** City, region, or country. Mapped to Indeed's `l`. */
  location?: string;
  /** `full_time`, `part_time`, `contract`, `internship`, or `temporary`. */
  job_type?: string;
  /** `true` or `false`. Adds Indeed's remote filter. */
  remote?: boolean;
  /** `1d`, `3d`, `7d`, or `14d`. */
  posted?: string;
};

export type IndeedJobsResponse = {
  /** Always "indeed". */
  engine: "indeed";
  /** Always "jobs". */
  family: "jobs";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    country: "us" | "gb" | "ca" | "au" | "in" | "de" | "fr" | "es" | "it" | "nl" | "ie" | "ch" | "sg" | "br" | "jp" | (string & {});
    location: string | null;
    job_type: "full_time" | "part_time" | "contract" | "internship" | "temporary" | (string & {}) | null;
    remote: boolean;
    posted: "1d" | "3d" | "7d" | "14d" | (string & {}) | null;
  };
  /** Length of results[]. */
  count: number;
  /** Postings Indeed matched for the search across the whole site, not just the cards returned. */
  total_results: number | null;
  /** total_results after Indeed merges duplicate postings. Use it to measure demand. */
  unique_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** 1-based rank in the results. */
    position: number;
    job_id: string;
    title: string;
    company: string;
    location: string | null;
    workplace_type: "remote" | "hybrid" | "onsite" | (string & {}) | null;
    remote: boolean;
    /** The pay as the card shows it. */
    salary_text: string | null;
    salary: {
      min: number | null;
      max: number | null;
      /** Only boards that publish a midpoint fill this. */
      median: number | null;
      /** ISO 4217 code, such as USD. */
      currency: string | null;
      period: "year" | "month" | "week" | "day" | "hour" | (string & {}) | null;
      source: "employer" | "estimated" | (string & {}) | null;
    } | null;
    /** As Indeed words it, such as Full-time. */
    job_type: string | null;
    /** The card's age label. */
    posted_age: string | null;
    posted_at: string | null;
    snippet: string | null;
    benefits: Array<string>;
    company_rating: number | null;
    company_reviews_count: number | null;
    company_url: string | null;
    easy_apply: boolean | null;
    urgently_hiring: boolean;
    /** Indeed sells placement for this listing. It is still a real opening. */
    sponsored: boolean;
    /** Absolute URL. */
    url: string;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type IndeedJobParams = {
  /** 16-character hex Indeed job key, from a search result. */
  job_id: string;
  /** The country of the search the job came from (`us` by default): a job opens only on its own country's Indeed site. */
  country?: string;
};

export type IndeedJobResponse = {
  /** Always "indeed". */
  engine: "indeed";
  /** Always "jobs". */
  family: "jobs";
  /** The request as resolved, with defaults filled in. */
  query: {
    job_id: string;
    country: "us" | "gb" | "ca" | "au" | "in" | "de" | "fr" | "es" | "it" | "nl" | "ie" | "ch" | "sg" | "br" | "jp" | (string & {});
  };
  /** The posting. */
  job: {
    job_id: string;
    title: string;
    company: string;
    location: string | null;
    workplace_type: "remote" | "hybrid" | "onsite" | (string & {}) | null;
    remote: boolean;
    salary_text: string | null;
    salary: {
      min: number | null;
      max: number | null;
      /** Only boards that publish a midpoint fill this. */
      median: number | null;
      /** ISO 4217 code, such as USD. */
      currency: string | null;
      period: "year" | "month" | "week" | "day" | "hour" | (string & {}) | null;
      source: "employer" | "estimated" | (string & {}) | null;
    } | null;
    job_type: string | null;
    posted_at: string | null;
    valid_through: string | null;
    company_logo: string | null;
    company_url: string | null;
    benefits: Array<string>;
    direct_apply: boolean | null;
    /** Absolute URL. */
    url: string;
    /** Bullet points grouped by the heading they sit under in the description. */
    highlights: {
      qualifications: Array<string>;
      responsibilities: Array<string>;
      benefits: Array<string>;
    };
    /** The description, one paragraph or bullet per entry. */
    paragraphs: Array<string>;
  };
};

export type IndeedCompaniesParams = {
  /** Company name. */
  q: string;
};

export type IndeedCompaniesResponse = {
  /** Always "indeed". */
  engine: "indeed";
  /** Always "jobs". */
  family: "jobs";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    /** The company's id: pass it as company. */
    company: string;
    name: string;
    rating: number | null;
    reviews_count: number;
    description: string | null;
    logo: string | null;
    /** Absolute URL. */
    url: string;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type IndeedCompanyParams = {
  /** Indeed company id such as `Google` or `Blue-Bottle-Coffee-db772533`, or an `indeed.com/cmp/` link. */
  company: string;
};

export type IndeedCompanyResponse = {
  /** Always "indeed". */
  engine: "indeed";
  /** Always "jobs". */
  family: "jobs";
  /** The request as resolved, with defaults filled in. */
  query: {
    company: string;
  };
  /** The company's profile. */
  company: {
    /** The company's id: pass it as company. */
    company: string;
    name: string;
    /** Absolute URL. */
    url: string;
    logo: string | null;
    rating: number | null;
    reviews_count: number | null;
    ratings: {
      work_life_balance: number | null;
      compensation_benefits: number | null;
      job_security_advancement: number | null;
      management: number | null;
      culture: number | null;
    } | null;
    rating_history: Array<{
      year: number;
      rating: number;
    }>;
    /** Indeed's Work Wellbeing Score, 0 to 100. */
    wellbeing_score: number | null;
    /** The survey answers behind the wellbeing score. */
    wellbeing: Array<{
      category: string;
      score: number;
    }>;
    description: string | null;
    industry: string | null;
    headquarters: string | null;
    founded: number | null;
    employees: string | null;
    revenue: string | null;
    website: string | null;
    ceo: {
      name: string;
      approval: number | null;
      photo: string | null;
    } | null;
    jobs_count: number | null;
    salaries: Array<{
      category: string | null;
      title: string;
      salary_text: string;
      salary: number | null;
      period: string | null;
      reports: number | null;
    }>;
    locations: Array<{
      name: string;
      rating: number | null;
    }>;
    faqs: Array<{
      question: string;
      answer: string;
    }>;
    similar_companies: Array<{
      /** The company's id: pass it as company. */
      company: string;
      name: string;
      rating: number | null;
      reviews_count: number | null;
      /** Absolute URL. */
      url: string;
    }>;
  };
};

export type IndeedReviewsParams = {
  /** Indeed company id such as `Google` or `Blue-Bottle-Coffee-db772533`, or an `indeed.com/cmp/` link. */
  company: string;
  /** `newest` (default), `highest_rating`, or `lowest_rating`. */
  sort_by?: string;
  /** Page to open, 1 to 500. Default 1. Send `page` or `cursor`, not both. */
  page?: number;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type IndeedReviewsResponse = {
  /** Always "indeed". */
  engine: "indeed";
  /** Always "jobs". */
  family: "jobs";
  /** The request as resolved, with defaults filled in. */
  query: {
    company: string;
    sort_by: "newest" | "highest_rating" | "lowest_rating" | (string & {});
    page: number;
  };
  /** The company reviewed: company, name, rating, reviews_count, url. */
  company: {
    /** The company's id: pass it as company. */
    company: string;
    name: string;
    rating: number | null;
    reviews_count: number | null;
    /** Absolute URL. */
    url: string;
  };
  /** Length of results[]. */
  count: number;
  /** The company's reviews on Indeed, across every country. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    review_id: string;
    title: string | null;
    text: string | null;
    pros: string | null;
    cons: string | null;
    rating: number | null;
    ratings: {
      work_life_balance: number | null;
      compensation_benefits: number | null;
      job_security_advancement: number | null;
      management: number | null;
      culture: number | null;
    };
    job_title: string | null;
    location: string | null;
    country: string | null;
    current_employee: boolean | null;
    /** The day the review was posted, YYYY-MM-DD. */
    date: string | null;
    helpful_count: number;
    unhelpful_count: number;
    url: string | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type InstagramPostParams = {
  /** The post's shortcode, such as `DeTUk4sDSp-`, or an instagram.com /p/, /reel/, or /tv/ link. */
  shortcode: string;
};

export type InstagramPostResponse = {
  /** Always "instagram". */
  engine: "instagram";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    shortcode: string;
  };
  post: {
    shortcode: string;
    post_id: string;
    /** Absolute URL. */
    url: string;
    type: "photo" | "video" | "reel" | "carousel" | (string & {});
    caption: string;
    caption_edited: boolean | null;
    alt_text: string | null;
    hashtags: Array<string>;
    mentions: Array<string>;
    published_at: string | null;
    duration_ms: number | null;
    cover: string | null;
    /** One entry per photo or video; a carousel has one per slide. */
    media: Array<{
      type: "photo" | "video" | (string & {});
      image: string | null;
      video_url: string | null;
      width: number | null;
      height: number | null;
      duration_ms: number | null;
    }>;
    /** Null when the author hides like counts. */
    likes_count: number | null;
    comments_count: number | null;
    author: {
      user_id: string;
      username: string;
      full_name: string | null;
      verified: boolean;
      /** Absolute URL. */
      url: string;
      private: boolean;
      avatar: string | null;
    };
    coauthors: Array<{
      user_id: string;
      username: string;
      full_name: string | null;
      verified: boolean;
      /** Absolute URL. */
      url: string;
    }> | null;
    tagged_users: Array<{
      user_id: string;
      username: string;
      full_name: string | null;
      verified: boolean;
      /** Absolute URL. */
      url: string;
    }> | null;
    /** The post's original sound. A licensed song is not read. */
    audio: {
      audio_id: string;
      title: string | null;
      artist: string | null;
    } | null;
    latest_comments: Array<{
      comment_id: string;
      text: string;
      published_at: string | null;
      likes_count: number | null;
      author: {
        user_id: string;
        username: string;
        full_name: string | null;
        verified: boolean;
        /** Absolute URL. */
        url: string;
      };
    }> | null;
  };
};

export type InstagramProfileParams = {
  /** The username, such as `nasa` or `@nasa`, or an instagram.com profile link. */
  username: string;
};

export type InstagramProfileResponse = {
  /** Always "instagram". */
  engine: "instagram";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    username: string;
  };
  profile: {
    user_id: string;
    username: string;
    full_name: string | null;
    /** Absolute URL. */
    url: string;
    bio: string | null;
    links: Array<{
      title: string | null;
      /** Absolute URL. */
      url: string;
    }>;
    avatar: string | null;
    verified: boolean;
    private: boolean;
    followers_count: number | null;
    following_count: number | null;
    /** As Instagram shows it: exact below 10,000, then rounded ("32K"). */
    posts_count: number | null;
    highlights: Array<{
      highlight_id: string;
      title: string | null;
      cover: string | null;
    }>;
    /** The first twelve posts on the profile grid, pinned posts first. */
    latest_posts: Array<{
      shortcode: string;
      /** Absolute URL. */
      url: string;
      type: "photo" | "video" | "reel" | "carousel" | (string & {});
      caption: string;
      alt_text: string | null;
      cover: string | null;
      /** The posting account: another one's on a collaboration. */
      author_username: string | null;
    }>;
  };
};

export type InstagramHashtagParams = {
  /** The hashtag, such as `coffee` or `#coffee`, or an instagram.com /explore/tags/ link. Letters, digits, and underscores. */
  hashtag: string;
};

export type InstagramHashtagResponse = {
  /** Always "instagram". */
  engine: "instagram";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    hashtag: string;
  };
  /** name, url, and related_searches[]: the searches Instagram suggests next to the tag, often empty. */
  hashtag: {
    name: string;
    /** Absolute URL. */
    url: string;
    related_searches: Array<string>;
  };
  /** Length of results[]. */
  count: number;
  /** Reels under the tag, as Instagram prints the number (4.5M is 4500000). Null when the page prints none. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Rank on the page, from 1. */
    position: number;
    /** The code in the reel's link; pass it to Post. post_id is Instagram's numeric id. */
    shortcode: string;
    post_id: string;
    /** The reel's link. */
    url: string;
    /** reel; photo if Instagram ever lists one. */
    type: "photo" | "video" | "reel" | "carousel" | (string & {});
    /** The caption; hashtags[] lists the tags in it. */
    caption: string;
    hashtags: Array<string>;
    /** The cover image, 640px. */
    cover: string | null;
    /** A link to the video file. It expires. */
    video_url: string | null;
    /** Plays. Null when the author hides counts. */
    plays_count: number | null;
    /** user_id, username, verified, avatar, url. */
    author: {
      user_id: string;
      username: string;
      verified: boolean;
      avatar: string | null;
      /** Absolute URL. */
      url: string;
    };
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type InstagramPostsParams = {
  /** The username, such as `nasa` or `@nasa`, or an instagram.com profile link. */
  username: string;
  /** Only posts published at or after this date (`2026-11-01`, from midnight UTC) or time (`2026-11-01T09:00:00Z`). Posts uploaded more than a day before it are not loaded. A call costs the same with it. */
  newer_than?: string;
};

export type InstagramPostsResponse = {
  /** Always "instagram". */
  engine: "instagram";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    username: string;
    /** Only items published at or after this time (ISO 8601, UTC) came back; null when unset. */
    newer_than: string | null;
  };
  /** The account, as Profiles returns it, without highlights and grid posts. */
  profile: {
    user_id: string;
    username: string;
    full_name: string | null;
    /** Absolute URL. */
    url: string;
    bio: string | null;
    links: Array<{
      title: string | null;
      /** Absolute URL. */
      url: string;
    }>;
    avatar: string | null;
    verified: boolean;
    private: boolean;
    followers_count: number | null;
    following_count: number | null;
    /** As Instagram shows it: exact below 10,000, then rounded ("32K"). */
    posts_count: number | null;
  };
  /** Length of results[]. */
  count: number;
  /** Posts on the account, as Instagram shows the number: exact below 10,000, rounded above (32K is 32000). */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Place on the grid, from 1; pinned posts come first. */
    position: number;
    /** The code in the post's link; post_id is Instagram's numeric id. */
    shortcode: string;
    post_id: string;
    /** Absolute URL. */
    url: string;
    /** photo, video, reel, or carousel. */
    type: "photo" | "video" | "reel" | "carousel" | (string & {});
    /** The caption; hashtags[] and mentions[] list what is in it. */
    caption: string;
    caption_edited: boolean | null;
    alt_text: string | null;
    hashtags: Array<string>;
    mentions: Array<string>;
    /** When it was posted, ISO 8601 UTC. */
    published_at: string | null;
    duration_ms: number | null;
    cover: string | null;
    /** Each photo or video: type, image, video_url, width, height, duration_ms. The links expire after a few days. */
    media: Array<{
      type: "photo" | "video" | (string & {});
      image: string | null;
      video_url: string | null;
      width: number | null;
      height: number | null;
      duration_ms: number | null;
    }>;
    /** Likes, exact; null when the author hides them. comments_count is the comment total. */
    likes_count: number | null;
    comments_count: number | null;
    author: {
      user_id: string;
      username: string;
      full_name: string | null;
      verified: boolean;
      /** Absolute URL. */
      url: string;
      private: boolean;
      avatar: string | null;
    };
    coauthors: Array<{
      user_id: string;
      username: string;
      full_name: string | null;
      verified: boolean;
      /** Absolute URL. */
      url: string;
    }> | null;
    tagged_users: Array<{
      user_id: string;
      username: string;
      full_name: string | null;
      verified: boolean;
      /** Absolute URL. */
      url: string;
    }> | null;
    /** The post's original sound. A licensed song is not read. */
    audio: {
      audio_id: string;
      title: string | null;
      artist: string | null;
    } | null;
    /** The newest comments the post's page shows, usually 12 to 15: comment_id, text, published_at, likes_count, author. Null when not known. */
    latest_comments: Array<{
      comment_id: string;
      text: string;
      published_at: string | null;
      likes_count: number | null;
      author: {
        user_id: string;
        username: string;
        full_name: string | null;
        verified: boolean;
        /** Absolute URL. */
        url: string;
      };
    }> | null;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type InstagramReelsParams = {
  /** The username, such as `nasa` or `@nasa`, or an instagram.com profile link. */
  username: string;
  /** Only reels created at or after this date (`2026-11-01`, from midnight UTC) or time (`2026-11-01T09:00:00Z`). It compares created_at, when the reel was uploaded, which for a scheduled reel is before it went out. A call costs the same with it. */
  newer_than?: string;
};

export type InstagramReelsResponse = {
  /** Always "instagram". */
  engine: "instagram";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    username: string;
    /** Only reels created at or after this time (ISO 8601, UTC) came back; null when unset. */
    newer_than: string | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the reels tab shows no count. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Place on the reels tab, from 1; pinned reels come first. */
    position: number;
    /** The code in the reel's link; pass it to Post. post_id is Instagram's numeric id. */
    shortcode: string;
    post_id: string;
    /** The reel's link. */
    url: string;
    /** When the reel was uploaded, read from its id, ISO 8601 UTC. Usually the minute it went out; a scheduled reel goes out later. Post returns when it went out. */
    created_at: string | null;
    /** The cover image, 640px. */
    cover: string | null;
    /** Pinned to the top of the reels tab. */
    pinned: boolean;
    /** Plays; null when the author hides counts. likes_count is likes, null likewise. */
    plays_count: number | null;
    /** Null when the author hides counts. */
    likes_count: number | null;
    /** Comments. */
    comments_count: number | null;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type InstagramCommentsParams = {
  /** A post or reel's shortcode, such as `DeTUk4sDSp-`, or its link. */
  shortcode: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type InstagramCommentsResponse = {
  /** Always "instagram". */
  engine: "instagram";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    shortcode: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** Instagram's id for the comment. */
    comment_id: string;
    /** The comment. */
    text: string;
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** Likes. */
    likes_count: number | null;
    /** Replies to it; null when Instagram does not show it. Their text is not read. */
    replies_count: number | null;
    /** user_id, username, full_name, verified, avatar, url. */
    author: {
      user_id: string | null;
      username: string;
      full_name: string | null;
      verified: boolean | null;
      avatar: string | null;
      /** Absolute URL. */
      url: string;
    };
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type InstagramTaggedParams = {
  /** A username such as `nasa` or `@nasa`, or a link to the profile. */
  username: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type InstagramTaggedResponse = {
  /** Always "instagram". */
  engine: "instagram";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    username: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** The post or reel's shortcode; send it to Posts or Comments. */
    shortcode: string;
    /** Instagram's numeric id. */
    post_id: string;
    /** The post or reel's page. */
    url: string;
    /** `photo`, `video`, `reel`, or `carousel`. */
    type: "photo" | "video" | "reel" | "carousel" | (string & {});
    /** The caption. */
    caption: string;
    /** Hashtags in the caption, without #. */
    hashtags: Array<string>;
    /** Accounts mentioned, without @. */
    mentions: Array<string>;
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** A video's length. */
    duration_ms: number | null;
    /** The cover image; null where the listing has none. */
    cover: string | null;
    /** The video file. */
    video_url: string | null;
    /** Plays; null when the author hides counts. */
    plays_count: number | null;
    /** Likes; null when the author hides counts. */
    likes_count: number | null;
    /** Comments. */
    comments_count: number | null;
    /** Shares. */
    shares_count: number | null;
    /** Marked as a paid partnership. */
    paid_partnership: boolean | null;
    /** name, lat, lng. */
    location: {
      name: string;
      lat: number | null;
      lng: number | null;
    } | null;
    /** user_id, username, full_name, verified, avatar, url. */
    author: {
      user_id: string | null;
      username: string;
      full_name: string | null;
      verified: boolean | null;
      avatar: string | null;
      /** Absolute URL. */
      url: string;
    };
    /** Accounts tagged in it: user_id, username, full_name. */
    tagged_users: Array<{
      user_id: string | null;
      username: string;
      full_name: string | null;
    }> | null;
    /** audio_id, title, artist. */
    audio: {
      audio_id: string;
      title: string | null;
      artist: string | null;
    } | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type InstagramSearchParams = {
  /** A keyword or phrase. */
  q: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type InstagramSearchResponse = {
  /** Always "instagram". */
  engine: "instagram";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** The post or reel's shortcode; send it to Posts or Comments. */
    shortcode: string;
    /** Instagram's numeric id. */
    post_id: string;
    /** The post or reel's page. */
    url: string;
    /** `photo`, `video`, `reel`, or `carousel`. */
    type: "photo" | "video" | "reel" | "carousel" | (string & {});
    /** The caption. */
    caption: string;
    /** Hashtags in the caption, without #. */
    hashtags: Array<string>;
    /** Accounts mentioned, without @. */
    mentions: Array<string>;
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** A video's length. */
    duration_ms: number | null;
    /** The cover image; null where the listing has none. */
    cover: string | null;
    /** The video file. */
    video_url: string | null;
    /** Plays; null when the author hides counts. */
    plays_count: number | null;
    /** Likes; null when the author hides counts. */
    likes_count: number | null;
    /** Comments. */
    comments_count: number | null;
    /** Shares; null where the search does not say. */
    shares_count: number | null;
    /** Marked as a paid partnership; null where the search does not say. */
    paid_partnership: boolean | null;
    /** name, lat, lng. */
    location: {
      name: string;
      lat: number | null;
      lng: number | null;
    } | null;
    /** user_id, username, full_name, verified, avatar, url. */
    author: {
      user_id: string | null;
      username: string;
      full_name: string | null;
      verified: boolean | null;
      avatar: string | null;
      /** Absolute URL. */
      url: string;
    };
    /** Accounts tagged in it: user_id, username, full_name. */
    tagged_users: Array<{
      user_id: string | null;
      username: string;
      full_name: string | null;
    }> | null;
    /** audio_id, title, artist. */
    audio: {
      audio_id: string;
      title: string | null;
      artist: string | null;
    } | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type InstagramContactParams = {
  /** The username, such as `bluebottle` or `@bluebottle`, or an instagram.com profile link. */
  username: string;
};

export type InstagramContactResponse = {
  /** Always "instagram". */
  engine: "instagram";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    username: string;
  };
  /** Null when the account shows no email or phone; the request is then free. */
  contact: {
    username: string;
    full_name: string | null;
    /** Absolute URL. */
    url: string;
    /** Emails on the account: its contact button first, then any in its bio. */
    emails: Array<string>;
    /** Phone numbers on the account, as it shows them. */
    phones: Array<string>;
    website: string | null;
    /** The links in its bio. */
    links: Array<{
      /** Absolute URL. */
      url: string;
      title: string | null;
    }>;
    biography: string | null;
    business_account: boolean | null;
    verified: boolean | null;
    private: boolean | null;
  } | null;
};

export type LinkedinProfileParams = {
  /** A profile URL such as `https://www.linkedin.com/in/satyanadella/`, or the id in it, `satyanadella`. */
  profile: string;
};

export type LinkedinProfileResponse = {
  /** Always "linkedin". */
  engine: "linkedin";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    profile: string;
  };
  profile: {
    /** LinkedIn's member id; stable when the public id changes. */
    profile_id: string | null;
    /** The name in the profile's URL: williamhgates. */
    public_id: string;
    /** Absolute URL. */
    url: string;
    first_name: string | null;
    last_name: string | null;
    full_name: string;
    headline: string | null;
    about: string | null;
    location: string | null;
    city: string | null;
    state: string | null;
    country: string | null;
    /** ISO 3166-1 alpha-2. */
    country_code: string | null;
    photo: string | null;
    cover_image: string | null;
    followers_count: number | null;
    /** As LinkedIn counts them; it shows 500 for any number above. */
    connections_count: number | null;
    verified: boolean | null;
    premium: boolean | null;
    influencer: boolean | null;
    creator: boolean | null;
    open_to_work: boolean | null;
    hiring: boolean | null;
    experience: Array<{
      title: string;
      company: string | null;
      company_id: string | null;
      company_url: string | null;
      employment_type: string | null;
      workplace_type: string | null;
      location: string | null;
      /** As LinkedIn shows it: "Feb 2014" or "2000". */
      start_date: string | null;
      /** As LinkedIn shows it; null while current. */
      end_date: string | null;
      current: boolean;
      /** As LinkedIn shows it: "3 yrs 2 mos". */
      duration: string | null;
      description: string | null;
    }>;
    education: Array<{
      school: string;
      school_id: string | null;
      school_url: string | null;
      degree: string | null;
      field_of_study: string | null;
      start_date: string | null;
      end_date: string | null;
    }>;
    skills: Array<string>;
    certifications: Array<{
      title: string;
      issuer: string | null;
      issued: string | null;
    }>;
    languages: Array<string>;
  };
};

export type LinkedinCompanyParams = {
  /** A company page URL such as `https://www.linkedin.com/company/stripe/`, or the name in it, `stripe`. */
  company: string;
};

export type LinkedinCompanyResponse = {
  /** Always "linkedin". */
  engine: "linkedin";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    company: string;
  };
  company: {
    company_id: string | null;
    /** The name in the page's URL: microsoft. */
    slug: string | null;
    /** Absolute URL. */
    url: string;
    name: string;
    tagline: string | null;
    description: string | null;
    website: string | null;
    industry: string | null;
    /** "Public Company", "Privately Held", and the like. */
    company_type: string | null;
    /** Members who list it as their employer. */
    employees_count: number | null;
    /** The size band the company states; max is null for the top band. */
    employees_range: {
      min: number | null;
      max: number | null;
    } | null;
    followers_count: number | null;
    founded_year: number | null;
    specialities: Array<string>;
    locations: Array<{
      line1: string | null;
      city: string | null;
      postal_code: string | null;
      country: string | null;
      headquarters: boolean;
    }>;
    logo: string | null;
    verified: boolean | null;
    /** From Crunchbase, as the page shows it; null when it shows none. */
    funding: {
      rounds: number | null;
      last_round_type: string | null;
      crunchbase_url: string | null;
    } | null;
  };
};

export type LinkedinJobParams = {
  /** A job id such as `4476882191`, from Job Search, or a LinkedIn job URL. */
  job_id: string;
};

export type LinkedinJobResponse = {
  /** Always "linkedin". */
  engine: "linkedin";
  /** Always "jobs". */
  family: "jobs";
  /** The request as resolved, with defaults filled in. */
  query: {
    job_id: string;
  };
  job: {
    job_id: string;
    /** Absolute URL. */
    url: string;
    title: string;
    description: string | null;
    company: {
      company_id: string | null;
      slug: string | null;
      name: string | null;
      url: string | null;
      logo: string | null;
      website: string | null;
      employees_count: number | null;
      followers_count: number | null;
    } | null;
    location: string | null;
    city: string | null;
    state: string | null;
    country: string | null;
    country_code: string | null;
    remote: boolean | null;
    workplace_type: string | null;
    /** "full_time", "part_time", "contract", and the like. */
    employment_type: string | null;
    experience_level: string | null;
    industries: Array<string>;
    salary: {
      min: number | null;
      max: number | null;
      text: string | null;
    } | null;
    applicants_count: number | null;
    views_count: number | null;
    /** ISO 8601, UTC. */
    posted_at: string | null;
    /** ISO 8601, UTC. */
    expires_at: string | null;
    /** "listed" while it takes applications, "closed" after. */
    status: string | null;
    /** The employer's own application page, when it has one. */
    apply_url: string | null;
    easy_apply: boolean | null;
    /** "Workday", "Greenhouse", and the like. */
    applicant_tracking_system: string | null;
    benefits: Array<string>;
    hiring_team: Array<{
      name: string;
      title: string | null;
      url: string | null;
    }>;
  };
};

export type LinkedinJobsParams = {
  /** A job title or keywords. */
  q: string;
  /** A city, region, or country, such as `Berlin` or `United States`. Default anywhere. */
  location?: string;
  /** Posted within the last `24h`, `week`, or `month`. Default any time. */
  posted?: string;
  /** `full-time`, `part-time`, `contract`, `internship`, or `temporary`. */
  employment_type?: string;
  /** `internship`, `entry`, `associate`, `mid-senior`, `director`, or `executive`. */
  experience_level?: string;
  /** `remote`, `hybrid`, or `onsite`. */
  workplace?: string;
  /** Jobs at one company: its numeric id, `company.company_id` from Companies. */
  company_id?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type LinkedinJobsResponse = {
  /** Always "linkedin". */
  engine: "linkedin";
  /** Always "jobs". */
  family: "jobs";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    location: string | null;
    posted: "24h" | "week" | "month" | (string & {}) | null;
    employment_type: "full-time" | "part-time" | "contract" | "internship" | "temporary" | (string & {}) | null;
    experience_level: "internship" | "entry" | "associate" | "mid-senior" | "director" | "executive" | (string & {}) | null;
    workplace: "remote" | "hybrid" | "onsite" | (string & {}) | null;
    company_id: string | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Rank across pages, from 1. */
    position: number;
    /** LinkedIn's job id; send it to Job Details as `job_id`. */
    job_id: string;
    /** The posting on LinkedIn. */
    url: string;
    /** The job title. */
    title: string;
    /** The hiring company's name. */
    company: string | null;
    /** The company's LinkedIn page. */
    company_url: string | null;
    /** The company's logo. */
    logo: string | null;
    /** Where the job is, as LinkedIn shows it. */
    location: string | null;
    /** When it was posted, ISO 8601 UTC. */
    posted_at: string | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type LinkedinPostsParams = {
  /** What to search for. */
  q: string;
  /** `hour`, `day`, `week`, `month`, or `year`: posts from that window only. */
  posted?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type LinkedinPostsResponse = {
  /** Always "linkedin". */
  engine: "linkedin";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    posted: "hour" | "day" | "week" | "month" | "year" | (string & {}) | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** The post's activity id. */
    post_id: string;
    /** The post's page. */
    url: string;
    /** The text. */
    text: string | null;
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** name, url, image. */
    author: {
      name: string | null;
      /** The author's profile or company page. */
      url: string | null;
      image: string | null;
    };
    /** Reactions; null where the listing does not show them. */
    reactions_count: number | null;
    /** Comments; null where the listing does not show them. */
    comments_count: number | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type LinkedinCompanyPostsParams = {
  /** A company page URL such as `https://www.linkedin.com/company/stripe/`, or the name in it. */
  company: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type LinkedinCompanyPostsResponse = {
  /** Always "linkedin". */
  engine: "linkedin";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    company: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** The post's activity id. */
    post_id: string;
    /** The post's page. */
    url: string;
    /** The text. */
    text: string | null;
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** name, url, image: the post's own author, also on a repost. */
    author: {
      name: string | null;
      /** The author's profile or company page. */
      url: string | null;
      image: string | null;
    };
    /** Reactions; null on pages after the first. */
    reactions_count: number | null;
    /** Comments; null on pages after the first. */
    comments_count: number | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type MapParams = {
  /** The website domain or starting URL, such as `https://example.com` or `example.com`. Public hostnames only. */
  url: string;
  /** Case-insensitive keyword filter applied to discovered URLs (space-separated tokens must all appear in the URL). */
  search?: string;
  /** Maximum number of URLs to return (`1` to `1000`). Default `200`. */
  max_urls?: number | string;
  /** `true` to keep URLs on subdomains of the target domain (e.g. `docs.example.com`). Default `false`. */
  include_subdomains?: boolean;
};

export type MapResponse = {
  /** Always "map". */
  engine: "map";
  /** Always "web". */
  family: "web";
  /** The request as resolved, with defaults filled in. */
  query: {
    url: string;
    search: string | null;
    max_urls: number;
    include_subdomains: boolean;
  };
  /** Which discovery sources answered: `robots_txt`, `sitemaps` (count read), `llms_txt`, and `html`. */
  sources_checked: {
    robots_txt: boolean;
    sitemaps: number;
    llms_txt: boolean;
    html: boolean;
  };
  /** Length of results[]. */
  count: number;
  /** Total discovered URLs matching `search`, before `max_urls` slicing. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Normalized absolute URL with fragments stripped. */
    url: string;
    /** Where the URL was first found: `sitemap`, `llms_txt`, or `html`. */
    source: "sitemap" | "llms_txt" | "html" | (string & {});
    /** Last-modified date from the XML sitemap, or null. */
    lastmod: string | null;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type FacebookAdsParams = {
  /** Keywords, as typed in the Library's search box. Give query, page_id, or both. */
  query?: string;
  /** A Page's numeric id, such as `20409006880`, for that Page's ads only. Facebook Pages returns it as page.page_id. */
  page_id?: string;
  /** Where the ads ran: an ISO 3166-1 alpha-2 code such as `US` or `GB`, or `ALL`. Default `US`. */
  country?: string;
  /** `active` (default), `inactive`, or `all`. */
  active_status?: string;
  /** `all` (default), `image`, `video`, `meme`, or `none`. */
  media_type?: string;
  /** `all` (default), or `political` for political and issue ads, which carry paid_for_by, spend, impressions, and reach. */
  ad_type?: string;
  /** `true` to match query as an exact phrase. Default `false`, any of its words. Needs query. */
  exact_phrase?: boolean;
  /** Keep ads that ran on or after this day, `YYYY-MM-DD`, whenever they started. */
  from?: string;
  /** Keep ads that ran on or before this day, `YYYY-MM-DD`. */
  to?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. It grows as you page: a search goes about 800 ads deep. */
  cursor?: string;
};

export type FacebookAdsResponse = {
  /** Always "facebook". */
  engine: "facebook";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    query: string | null;
    page_id: string | null;
    country: string;
    active_status: "active" | "inactive" | "all" | (string & {});
    media_type: "all" | "image" | "video" | "meme" | "none" | (string & {});
    ad_type: "all" | "political" | (string & {});
    exact_phrase: boolean;
    /** Ads that ran on or after this day, YYYY-MM-DD. */
    from: string | null;
    /** Ads that ran on or before this day, YYYY-MM-DD. */
    to: string | null;
  };
  /** Length of results[]. */
  count: number;
  /** Ads matching, as the Library counts them; it stops at 50,000, so 50001 means more. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Place in the Library's results, from 1, counting on across pages. */
    position: number;
    /** The ad's Library id; url opens it in the Library. */
    ad_archive_id: string;
    /** The ad in the Ad Library. */
    url: string;
    /** Running now. started_at and ended_at are its run dates, ISO 8601 UTC; ended_at is null while it runs. */
    active: boolean;
    started_at: string | null;
    /** Null while it runs. */
    ended_at: string | null;
    /** Where it runs: facebook, instagram, messenger, threads, audience_network. */
    platforms: Array<string>;
    /** image, video, carousel, dco (several versions), or dpa (a catalog ad). */
    format: string | null;
    /** Ads in the Library that share this creative. */
    versions_count: number | null;
    /** The advertiser: page_id, name, url, avatar, likes_count, categories. */
    page: {
      page_id: string;
      name: string | null;
      url: string | null;
      avatar: string | null;
      likes_count: number | null;
      categories: Array<string>;
    };
    title: string | null;
    /** The ad's text. title, caption (the domain shown), link_url, and link_description go with it. */
    body: string | null;
    /** The domain shown under the creative. */
    caption: string | null;
    link_url: string | null;
    link_description: string | null;
    /** The button, such as "Shop now"; cta_type is its kind. */
    cta_text: string | null;
    cta_type: string | null;
    /** The creative's images, full size. */
    images: Array<string>;
    /** The creative's videos: video_url, preview_image. */
    videos: Array<{
      /** Absolute URL. */
      video_url: string;
      preview_image: string | null;
    }>;
    /** A carousel's cards, or a catalog ad's products: title, body, link_url, cta_text, image, video_url. */
    cards: Array<{
      title: string | null;
      body: string | null;
      link_url: string | null;
      cta_text: string | null;
      image: string | null;
      video_url: string | null;
    }>;
    /** Special categories the Library files it under, such as "POLITICAL". */
    categories: Array<string>;
    /** A political or issue ad's disclaimer: who paid for it. */
    paid_for_by: string | null;
    /** Amount spent: text as the Library prints it ("$500K - $600K"), lower, upper (null for "more than"), and currency, the advertiser's own. Political and issue ads only. */
    spend: {
      /** As the Library prints it. */
      text: string;
      lower: number | null;
      /** Null when the Library says only more than the lower bound. */
      upper: number | null;
      /** ISO 4217, the advertiser's own currency. */
      currency: string | null;
    } | null;
    /** Times shown, as a range: text, lower, upper. Political and issue ads only. */
    impressions: {
      /** As the Library prints it. */
      text: string;
      lower: number | null;
      /** Null when the Library says only more than the lower bound. */
      upper: number | null;
    } | null;
    /** People reached, the Library's estimate: text, lower, upper. Political and issue ads only. */
    reach: {
      /** As the Library prints it. */
      text: string;
      lower: number | null;
      /** Null when the Library says only more than the lower bound. */
      upper: number | null;
    } | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type RedditSearchParams = {
  /** What to search for. */
  q: string;
  /** Search one subreddit only: a name such as `espresso`, `r/espresso`, or its link. */
  subreddit?: string;
  /** `relevance`, `hot`, `top`, `new`, or `comments`. Default relevance. */
  sort?: string;
  /** `hour`, `day`, `week`, `month`, `year`, or `all`. Default all. */
  time?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type RedditSearchResponse = {
  /** Always "reddit". */
  engine: "reddit";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    /** The subreddit searched; null for all of Reddit. */
    subreddit: string | null;
    sort: "relevance" | "hot" | "top" | "new" | "comments" | (string & {}) | null;
    time: "hour" | "day" | "week" | "month" | "year" | "all" | (string & {}) | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Rank across pages, from 1. */
    position: number;
    /** Reddit's post id, such as `1w58kht`; send it to Posts or Comments as `post`. */
    post_id: string;
    /** The post's page on Reddit. */
    url: string;
    /** The title. */
    title: string;
    /** The poster's username; null for a deleted account. */
    author: string | null;
    author_id: string | null;
    /** The subreddit, without r/. */
    subreddit: string;
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** When it was last edited, ISO 8601 UTC; null when not edited, or when Reddit does not say. */
    edited_at: string | null;
    /** Upvotes minus downvotes, as Reddit shows it. */
    score: number | null;
    /** The share of votes that are upvotes, 0 to 1. */
    upvote_ratio: number | null;
    /** Comments. */
    comments_count: number | null;
    /** A text post's text, as Markdown; null for a link post, and where a listing shows none. */
    body: string | null;
    /** Where a link post points; null for a text post. */
    link_url: string | null;
    /** The link's site, or `self.<subreddit>` for a text post. */
    domain: string | null;
    /** The post's preview image. */
    image: string | null;
    /** Images and videos: type, url, video_url, width, height. Null when the listing does not say. */
    media: Array<{
      /** "image", "video", "gallery", and the like. */
      type: string;
      /** Absolute URL. */
      url: string;
      video_url: string | null;
      width: number | null;
      height: number | null;
    }> | null;
    /** Marked NSFW. */
    nsfw: boolean | null;
    /** Locked: no new comments. */
    locked: boolean | null;
    /** Archived: no new votes or comments. */
    archived: boolean | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type RedditSubredditParams = {
  /** A name such as `espresso`, `r/espresso`, or the subreddit's link. */
  subreddit: string;
  /** `hot`, `new`, or `top`. Default hot. */
  sort?: string;
  /** With `sort=top` only: `hour`, `day`, `week`, `month`, `year`, or `all`. Default day. */
  time?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type RedditSubredditResponse = {
  /** Always "reddit". */
  engine: "reddit";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    subreddit: string;
    sort: "hot" | "new" | "top" | (string & {});
    time: "hour" | "day" | "week" | "month" | "year" | "all" | (string & {}) | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Rank across pages, from 1. */
    position: number;
    /** Reddit's post id, such as `1w58kht`; send it to Posts or Comments as `post`. */
    post_id: string;
    /** The post's page on Reddit. */
    url: string;
    /** The title. */
    title: string;
    /** The poster's username; null for a deleted account. */
    author: string | null;
    author_id: string | null;
    /** The subreddit, without r/. */
    subreddit: string;
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** When it was last edited, ISO 8601 UTC; null when not edited, or when Reddit does not say. */
    edited_at: string | null;
    /** Upvotes minus downvotes, as Reddit shows it. */
    score: number | null;
    /** The share of votes that are upvotes, 0 to 1. */
    upvote_ratio: number | null;
    /** Comments. */
    comments_count: number | null;
    /** A text post's text, as Markdown; null for a link post, and where a listing shows none. */
    body: string | null;
    /** Where a link post points; null for a text post. */
    link_url: string | null;
    /** The link's site, or `self.<subreddit>` for a text post. */
    domain: string | null;
    /** The post's preview image. */
    image: string | null;
    /** Images and videos: type, url, video_url, width, height. Null when the listing does not say. */
    media: Array<{
      /** "image", "video", "gallery", and the like. */
      type: string;
      /** Absolute URL. */
      url: string;
      video_url: string | null;
      width: number | null;
      height: number | null;
    }> | null;
    /** Marked NSFW. */
    nsfw: boolean | null;
    /** Locked: no new comments. */
    locked: boolean | null;
    /** Archived: no new votes or comments. */
    archived: boolean | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type RedditPostParams = {
  /** A post id such as `z1c9z`, or the post's link (reddit.com, old.reddit.com, or redd.it). */
  post: string;
};

export type RedditPostResponse = {
  /** Always "reddit". */
  engine: "reddit";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    post_id: string;
  };
  post: {
    /** Reddit's base-36 post id: 1w58kht. */
    post_id: string;
    /** The post's page on Reddit. */
    url: string;
    title: string;
    /** null for a deleted account ("[deleted]" on Reddit). */
    author: string | null;
    author_id: string | null;
    subreddit: string;
    /** ISO 8601, UTC. */
    published_at: string | null;
    /** null when not edited, or when Reddit does not say. */
    edited_at: string | null;
    score: number | null;
    upvote_ratio: number | null;
    comments_count: number | null;
    /** The text of a text post, as Markdown; null for a link post, and where a listing shows none. */
    body: string | null;
    /** Where a link post points; null for a text post. */
    link_url: string | null;
    domain: string | null;
    image: string | null;
    /** Images and videos; null when the listing does not say. */
    media: Array<{
      /** "image", "video", "gallery", and the like. */
      type: string;
      /** Absolute URL. */
      url: string;
      video_url: string | null;
      width: number | null;
      height: number | null;
    }> | null;
    nsfw: boolean | null;
    locked: boolean | null;
    archived: boolean | null;
  };
};

export type RedditCommentsParams = {
  /** A post id such as `z1c9z`, or the post's link. */
  post: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type RedditCommentsResponse = {
  /** Always "reddit". */
  engine: "reddit";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    post_id: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order in the thread across pages, from 1. */
    position: number;
    /** Reddit's comment id. */
    comment_id: string;
    /** The comment's own link. */
    url: string | null;
    /** The commenter's username; null for a deleted account. */
    author: string | null;
    /** The comment, as Markdown. */
    body: string;
    /** Upvotes minus downvotes. */
    score: number | null;
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** The comment this one replies to; null for a reply to the post. */
    parent_id: string | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type ReutersSearchParams = {
  /** Path under reuters.com: `world` (default), `business`, `business/finance`, `markets`, `technology`, `sports`, … Mutually exclusive with `author`. */
  section?: string;
  /** `reuters.com/authors/` slug. Mutually exclusive with `section`. */
  author?: string;
};

export type ReutersSearchResponse = {
  /** Always "reuters". */
  engine: "reuters";
  /** The request as resolved, with defaults filled in. */
  query: {
    section: string | null;
    author: string | null;
  };
  /** title and url of the page that was read. */
  listing: {
    title: string | null;
    /** Absolute URL. */
    url: string;
  };
  /** Always "news". */
  family: "news";
  /** Length of results[]. */
  count: number;
  /** Stories on an author page. Null on a section. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** 1-based rank across pages (page 2 of a 10-per-page search starts at 11). */
    position: number;
    /** The publisher's id for the article, when the listing has one. */
    article_id: string | null;
    /** Headline from the listing page. */
    title: string;
    /** Canonical article URL. Pass it to the same API's /article endpoint. */
    url: string;
    /** Standfirst or teaser on the card. */
    summary: string | null;
    /** ISO-8601 publish time. */
    published_at: string | null;
    /** ISO-8601 time of the last update. */
    updated_at: string | null;
    /** Section label on the card. */
    section: string | null;
    /** Kicker or subsection on the card. */
    kicker: string | null;
    /** name and url. Empty when the listing has no byline. */
    authors: Array<{
      name: string;
      url: string | null;
    }>;
    /** url, caption, credit. */
    image: {
      /** Absolute URL. */
      url: string;
      caption: string | null;
      credit: string | null;
    } | null;
    /** Usually article. */
    content_type: string;
    /** Null when the listing does not say. */
    premium: boolean | null;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: string | null;
};

export type ReutersArticleParams = {
  /** Article URL, usually a `url` from a search result on this API. */
  url: string;
};

export type ReutersArticleResponse = {
  /** Always "reuters". */
  engine: "reuters";
  /** Always "news". */
  family: "news";
  /** The request as resolved, with defaults filled in. */
  query: {
    /** Absolute URL. */
    url: string;
  };
  /** The story. */
  article: {
    article_id: string | null;
    title: string;
    description: string | null;
    /** Absolute URL. */
    url: string;
    language: string | null;
    authors: Array<{
      name: string;
      url: string | null;
    }>;
    published_at: string | null;
    updated_at: string | null;
    section: string | null;
    subsection: string | null;
    tags: Array<string>;
    image: {
      /** Absolute URL. */
      url: string;
      caption: string | null;
      credit: string | null;
    } | null;
    highlights: Array<string>;
    paragraphs: Array<string>;
    words_count: number;
    reading_time_minutes: number;
    /** free: no wall. metered: a free-article meter or registration wall. premium: subscribers only. */
    access: "free" | "metered" | "premium" | (string & {});
    /** True when the page carried only part of the story (paywall or meter). */
    body_truncated: boolean;
    related: Array<{
      title: string;
      /** Absolute URL. */
      url: string;
    }>;
  };
};

export type ScrapeParams = {
  /** The page, with `http://` or `https://`. Public hostnames only: IP addresses, localhost, custom ports, and URLs with a username or password are rejected. */
  url: string;
  /** `true` to load the page in a browser first, for content built in JavaScript. Billed at the render rate. Default `false`. */
  render?: boolean;
  /** `html` (default) for the whole page, `markdown` for its main content as markdown, or `text` for its main content as plain text. Markdown and text leave out scripts, styles, menus, headers and footers, and make links absolute. Same price for each. */
  format?: string;
  /** `true` to also return `page.links[]`, the deduplicated absolute HTTP(S) links found on the page (up to 500). Default `false`. */
  include_links?: boolean;
  /** Cap the returned content length (`200` to `500000` characters) at a paragraph or word boundary so AI agents stay inside their context budget. Sets `page.truncated: true` when shortened. */
  max_chars?: number | string;
  /** Load the page from an IP in this country, a two-letter code such as `de`. Same price. Left out, the page is loaded from the United States. */
  country?: string;
  /** A name of your choosing, such as `cart-1` (up to 64 letters, digits, `-` and `_`). Calls with the same name load their pages as one visitor: the same IP, with the cookies the sites set so far, with or without a browser. Kept for 10 minutes after its last page. Its country is set by its first call. */
  session?: string;
  /** Read the page once an element is on it, given as a CSS selector such as `#results`; waits up to 10 seconds. Loads the page in a browser, at the render rate. */
  wait_for?: string;
  /** Wait this long before the page is read, `100` to `10000` milliseconds. Loads the page in a browser, at the render rate. */
  wait_ms?: number | string;
  /** Steps to do on the page before it is read: a JSON list of up to 20, URL-encoded, such as `[{"type":"click","selector":"#load-more"}]`. Types: `click` {selector}, `fill` {selector, value}, `select` {selector, value}, `press` {key: Enter, Tab, Escape, an arrow, PageUp, PageDown, Home or End}, `scroll` {to: bottom or top, or selector}, `wait` {ms}, `wait_for` {selector}. After each step the page gets time to answer. Password fields are never filled. Loads the page in a browser, at the render rate. */
  actions?: ReadonlyArray<Record<string, unknown>>;
};

export type ScrapeResponse = {
  /** Always "scrape". */
  engine: "scrape";
  /** Always "web". */
  family: "web";
  /** The request as resolved, with defaults filled in. */
  query: {
    url: string;
    render: boolean;
    format: "html" | "markdown" | "text" | (string & {});
    include_links?: boolean;
    max_chars?: number;
    country?: string;
    session?: string;
    wait_for?: string;
    wait_ms?: number;
    actions?: Array<{
      type: "click";
      selector: string;
    } | {
      type: "fill";
      selector: string;
      value: string;
    } | {
      type: "select";
      selector: string;
      value: string;
    } | {
      type: "press";
      key: "Enter" | "Tab" | "Escape" | "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight" | "PageUp" | "PageDown" | "Home" | "End" | (string & {});
    } | {
      type: "scroll";
      to?: "top" | "bottom" | (string & {});
      selector?: string;
    } | {
      type: "wait";
      ms: number;
    } | {
      type: "wait_for";
      selector: string;
    }>;
  };
  page: {
    /** Where the page ended up, after redirects. */
    final_url: string;
    /** The HTTP status the site answered with. */
    status: number;
    /** A browser served the page, so its JavaScript ran. Not what was asked. Null when not known. */
    rendered: boolean | null;
    title: string | null;
    /** Structured metadata extracted from the page head (description, canonical URL, Open Graph image, author, publish date, language). */
    metadata?: {
      description: string | null;
      canonical_url: string | null;
      og_image: string | null;
      author: string | null;
      published_at: string | null;
      language: string | null;
    };
    /** The page's HTML, when format=html. */
    html?: string;
    /** The page's main content as markdown, when format=markdown. */
    markdown?: string;
    /** The page's main content as plain text, when format=text. */
    text?: string;
    /** true when content was shortened to fit max_chars. */
    truncated?: boolean;
    /** Deduplicated absolute links on the page, when include_links=true. */
    links?: Array<{
      text: string;
      url: string;
    }>;
  };
};

export type ScreenshotParams = {
  /** The page to capture, with `http://` or `https://`. Public hostnames only. */
  url: string;
  /** Output format: `png` (default), `jpeg`, or `pdf`. */
  format?: string;
  /** Viewport width in pixels (`320` to `1920`). Default `1280`. */
  width?: number | string;
  /** Viewport height in pixels (`320` to `1440`). Default `800`. */
  height?: number | string;
  /** `true` to capture the full scrollable page height (for `png` and `jpeg`). Default `false`. */
  full_page?: boolean;
  /** `true` to emulate `prefers-color-scheme: dark`. Default `false`. */
  dark_mode?: boolean;
  /** Extra milliseconds to wait after load before capturing (`0` to `5000`). Default `0`. */
  delay_ms?: number | string;
};

export type ScreenshotResponse = {
  /** Always "screenshot". */
  engine: "screenshot";
  /** Always "web". */
  family: "web";
  /** The request as resolved, with defaults filled in. */
  query: {
    url: string;
    format: "png" | "jpeg" | "pdf" | (string & {});
    width: number;
    height: number;
    full_page: boolean;
    dark_mode: boolean;
    delay_ms: number;
  };
  capture: {
    final_url: string;
    status: number;
    title: string | null;
    format: "png" | "jpeg" | "pdf" | (string & {});
    content_type: string;
    width: number;
    height: number;
    bytes: number;
    data_base64: string;
  };
};

export type TiktokVideoParams = {
  /** The post id, such as `6718335390845095173`, or a tiktok.com/@user/video/ or /photo/ link. */
  video_id: string;
};

export type TiktokVideoResponse = {
  /** Always "tiktok". */
  engine: "tiktok";
  /** Always "video". */
  family: "video";
  /** The request as resolved, with defaults filled in. */
  query: {
    video_id: string;
  };
  video: {
    video_id: string;
    /** Absolute URL. */
    url: string;
    /** A photo post is a slideshow of images with a soundtrack. Null when not known. */
    type: "video" | "photo" | (string & {}) | null;
    description: string;
    /** ISO 8601, UTC. */
    published_at: string | null;
    duration_ms: number | null;
    cover: string | null;
    /** A photo post's slides; null when not known. */
    images: Array<string> | null;
    hashtags: Array<string>;
    mentions: Array<string>;
    language: string | null;
    country: string | null;
    is_ad: boolean | null;
    ai_generated: boolean | null;
    views_count: number | null;
    likes_count: number | null;
    comments_count: number | null;
    shares_count: number | null;
    saves_count: number | null;
    reposts_count: number | null;
    author: {
      user_id: string;
      username: string;
      nickname: string | null;
      verified: boolean | null;
      avatar: string | null;
      /** Absolute URL. */
      url: string;
      followers_count: number | null;
      likes_count: number | null;
      videos_count: number | null;
    };
    music: {
      music_id: string;
      title: string | null;
      author: string | null;
      original: boolean | null;
      duration_ms: number | null;
    } | null;
  };
};

export type TiktokProfileParams = {
  /** The username, such as `nasa` or `@nasa`, or a tiktok.com/@name link. */
  username: string;
};

export type TiktokProfileResponse = {
  /** Always "tiktok". */
  engine: "tiktok";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    username: string;
  };
  profile: {
    user_id: string;
    sec_uid: string | null;
    username: string;
    nickname: string | null;
    /** Absolute URL. */
    url: string;
    bio: string | null;
    bio_link: string | null;
    avatar: string | null;
    verified: boolean;
    private: boolean;
    /** Null when the account's type is not known. */
    organization: boolean | null;
    language: string | null;
    /** ISO 8601, UTC. */
    created_at: string | null;
    followers_count: number | null;
    following_count: number | null;
    likes_count: number | null;
    videos_count: number | null;
  };
};

export type TiktokVideosParams = {
  /** The username, such as `nasa` or `@nasa`, or a tiktok.com/@name link. */
  username: string;
  /** Only posts published at or after this date (`2026-11-01`, from midnight UTC) or time (`2026-11-01T09:00:00Z`). The more recent it is, the faster the answer. A call costs the same with it. */
  newer_than?: string;
};

export type TiktokVideosResponse = {
  /** Always "tiktok". */
  engine: "tiktok";
  /** Always "video". */
  family: "video";
  /** The request as resolved, with defaults filled in. */
  query: {
    username: string;
    /** Only items published at or after this time (ISO 8601, UTC) came back; null when unset. */
    newer_than: string | null;
  };
  /** The account, with the Profile endpoint’s fields and exact counts. */
  profile: {
    user_id: string;
    sec_uid: string | null;
    username: string;
    nickname: string | null;
    /** Absolute URL. */
    url: string;
    bio: string | null;
    bio_link: string | null;
    avatar: string | null;
    verified: boolean;
    private: boolean;
    /** Null when the account's type is not known. */
    organization: boolean | null;
    language: string | null;
    /** ISO 8601, UTC. */
    created_at: string | null;
    followers_count: number | null;
    following_count: number | null;
    likes_count: number | null;
    videos_count: number | null;
  };
  /** Length of results[]. */
  count: number;
  /** The account’s public posts, as its profile counts them. One request returns the most recent of them. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    video_id: string;
    /** Absolute URL. */
    url: string;
    /** A photo post is a slideshow of images with a soundtrack. Null when not known. */
    type: "video" | "photo" | (string & {}) | null;
    description: string;
    /** ISO 8601, UTC. */
    published_at: string | null;
    duration_ms: number | null;
    cover: string | null;
    /** A photo post's slides; null when not known. */
    images: Array<string> | null;
    hashtags: Array<string>;
    mentions: Array<string>;
    language: string | null;
    country: string | null;
    is_ad: boolean | null;
    ai_generated: boolean | null;
    views_count: number | null;
    likes_count: number | null;
    comments_count: number | null;
    shares_count: number | null;
    saves_count: number | null;
    reposts_count: number | null;
    author: {
      user_id: string;
      username: string;
      nickname: string | null;
      verified: boolean | null;
      avatar: string | null;
      /** Absolute URL. */
      url: string;
      followers_count: number | null;
      likes_count: number | null;
      videos_count: number | null;
    };
    music: {
      music_id: string;
      title: string | null;
      author: string | null;
      original: boolean | null;
      duration_ms: number | null;
    } | null;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type TiktokHashtagParams = {
  /** The hashtag’s name, such as `espresso` or `#espresso`, or a tiktok.com/tag/ link. */
  hashtag: string;
};

export type TiktokHashtagResponse = {
  /** Always "tiktok". */
  engine: "tiktok";
  /** Always "video". */
  family: "video";
  /** The request as resolved, with defaults filled in. */
  query: {
    hashtag: string;
  };
  /** hashtag_id, name, url, description, videos_count, and views_count (views of all its posts). */
  hashtag: {
    hashtag_id: string;
    name: string;
    /** Absolute URL. */
    url: string;
    description: string | null;
    videos_count: number | null;
    views_count: number | null;
  };
  /** Length of results[]. */
  count: number;
  /** Posts that use the hashtag, as TikTok counts them. One request returns the first 100 or so. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    video_id: string;
    /** Absolute URL. */
    url: string;
    /** A photo post is a slideshow of images with a soundtrack. Null when not known. */
    type: "video" | "photo" | (string & {}) | null;
    description: string;
    /** ISO 8601, UTC. */
    published_at: string | null;
    duration_ms: number | null;
    cover: string | null;
    /** A photo post's slides; null when not known. */
    images: Array<string> | null;
    hashtags: Array<string>;
    mentions: Array<string>;
    language: string | null;
    country: string | null;
    is_ad: boolean | null;
    ai_generated: boolean | null;
    views_count: number | null;
    likes_count: number | null;
    comments_count: number | null;
    shares_count: number | null;
    saves_count: number | null;
    reposts_count: number | null;
    author: {
      user_id: string;
      username: string;
      nickname: string | null;
      verified: boolean | null;
      avatar: string | null;
      /** Absolute URL. */
      url: string;
      followers_count: number | null;
      likes_count: number | null;
      videos_count: number | null;
    };
    music: {
      music_id: string;
      title: string | null;
      author: string | null;
      original: boolean | null;
      duration_ms: number | null;
    } | null;
  }>;
  /** Always null: the source shows one page. */
  next_cursor: null;
};

export type TiktokSearchParams = {
  /** A keyword or phrase. */
  q: string;
  /** `relevance`, `likes`, or `date`. Default relevance. */
  sort?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type TiktokSearchResponse = {
  /** Always "tiktok". */
  engine: "tiktok";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    sort: "relevance" | "likes" | "date" | (string & {});
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    position: number;
    video_id: string;
    /** Absolute URL. */
    url: string;
    /** A photo post is a slideshow of images with a soundtrack. Null when not known. */
    type: "video" | "photo" | (string & {}) | null;
    description: string;
    /** ISO 8601, UTC. */
    published_at: string | null;
    duration_ms: number | null;
    cover: string | null;
    /** A photo post's slides; null when not known. */
    images: Array<string> | null;
    hashtags: Array<string>;
    mentions: Array<string>;
    language: string | null;
    country: string | null;
    is_ad: boolean | null;
    ai_generated: boolean | null;
    views_count: number | null;
    likes_count: number | null;
    comments_count: number | null;
    shares_count: number | null;
    saves_count: number | null;
    reposts_count: number | null;
    author: {
      user_id: string;
      username: string;
      nickname: string | null;
      verified: boolean | null;
      avatar: string | null;
      /** Absolute URL. */
      url: string;
      followers_count: number | null;
      likes_count: number | null;
      videos_count: number | null;
    };
    music: {
      music_id: string;
      title: string | null;
      author: string | null;
      original: boolean | null;
      duration_ms: number | null;
    } | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TiktokCommentsParams = {
  /** A post id such as `6718335390845095173`, or a link to the post. */
  video_id: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type TiktokCommentsResponse = {
  /** Always "tiktok". */
  engine: "tiktok";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    video_id: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** TikTok's id for the comment. */
    comment_id: string;
    /** The comment. */
    text: string;
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** Likes. */
    likes_count: number | null;
    /** Replies to it. Their text is not read. */
    replies_count: number | null;
    /** user_id, username, nickname, avatar, url. */
    author: {
      user_id: string | null;
      username: string;
      nickname: string | null;
      avatar: string | null;
      /** Absolute URL. */
      url: string;
    };
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TrustpilotReviewsParams = {
  /** Public hostname, with or without `https://`. IPs and localhost are rejected. */
  domain: string;
  /** Star filter, 1 through 5. Accepts `5`, `1,2`, or repeated `stars=1&stars=2`. */
  stars?: string;
  /** ISO 639-1/3 code, or `all`. `.com` defaults to English unless `all` is set. */
  language?: string;
  /** `recency` (Trustpilot default) or `relevance`. */
  sort?: string;
  /** `last30days`, `last3months`, `last6months`, or `last12months`. */
  date?: string;
  /** `true` to keep verified reviews only. */
  verified?: boolean;
  /** `true` to keep reviews with a company reply. */
  replies?: boolean;
  /** Keyword to search the reviews for (Trustpilot's `search=`). */
  q?: string;
  /** Trustpilot topic id, e.g. `customer_service`. */
  topic?: string;
  /** Only reviews published at or after this date (`2026-11-01`, from midnight UTC) or time (`2026-11-01T09:00:00Z`). Paging stops once a page reaches older ones (next_cursor is null), unless sort=relevance, which is not by date. A call costs the same with it. */
  newer_than?: string;
  /** Page to open, 1 to 10. Default 1. Send `page` or `cursor`, not both. */
  page?: number;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type TrustpilotReviewsResponse = {
  /** Always "trustpilot". */
  engine: "trustpilot";
  /** Always "reviews". */
  family: "reviews";
  /** The request as resolved, with defaults filled in. */
  query: {
    domain: string;
    stars: Array<number> | null;
    language: string | null;
    sort: "recency" | "relevance" | (string & {}) | null;
    date: "last30days" | "last3months" | "last6months" | "last12months" | (string & {}) | null;
    verified: boolean;
    replies: boolean;
    q: string | null;
    topic: string | null;
    /** Only items published at or after this time (ISO 8601, UTC) came back; null when unset. */
    newer_than: string | null;
    page: number;
  };
  /** The profile: business_id, trust_score, rating_distribution, categories, contact, claim status, reply_behavior. */
  business: {
    business_id: string | null;
    name: string | null;
    domain: string | null;
    profile_url: string | null;
    website_url: string | null;
    logo_url: string | null;
    trust_score: number | null;
    stars: number | null;
    reviews_count: number | null;
    review_count_last_12_months: number | null;
    rating_distribution: Array<{
      stars: number;
      reviews_count: number;
      percent: number;
    }> | null;
    categories: Array<{
      category: string;
      name: string | null;
      is_primary: boolean;
    }>;
    category_path: Array<{
      category: string;
      name: string | null;
    }>;
    description: string | null;
    country_code: string | null;
    contact: {
      email: string | null;
      phone: string | null;
      support_url: string | null;
      address: string | null;
      city: string | null;
      zip_code: string | null;
      country: string | null;
    } | null;
    is_claimed: boolean | null;
    claimed_at: string | null;
    is_closed: boolean | null;
    is_temporarily_closed: boolean | null;
    is_collecting_reviews: boolean | null;
    uses_paid_features: boolean | null;
    uses_ai_replies: boolean | null;
    has_incentivised_reviews: boolean | null;
    has_consumer_alert: boolean | null;
    verification: {
      payment_method: boolean;
      user_identity: boolean;
      google: boolean;
      persona: boolean;
    } | null;
    reply_behavior: {
      negative_reply_rate: number | null;
      average_days_to_reply: number | null;
      negative_reviews_count: number | null;
      negative_replies_count: number | null;
      last_negative_reply_at: string | null;
    } | null;
    locations_count: number | null;
  } | null;
  /** Languages the profile has reviews in: code, name, reviews_count. Pass a code as language. */
  languages: Array<{
    code: string;
    name: string | null;
    reviews_count: number | null;
  }>;
  /** Trustpilot's review summary: text, and topics[] {topic, name, summary}. Pass a topic as topic. */
  ai_summary: {
    text: string | null;
    topics: Array<{
      topic: string;
      name: string | null;
      summary: string | null;
    }>;
  } | null;
  /** Profiles Trustpilot lists as similar: business_id, name, domain, trust_score, reviews_count. */
  similar_businesses: Array<{
    business_id: string | null;
    name: string | null;
    domain: string | null;
    profile_url: string | null;
    logo_url: string | null;
    trust_score: number | null;
    stars: number | null;
    reviews_count: number | null;
  }>;
  /** Length of results[]. */
  count: number;
  /** Reviews matching the filters, from Trustpilot's pagination block. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    review_id: string;
    title: string | null;
    body: string | null;
    rating: number | null;
    author: string | null;
    country: string | null;
    published_at: string | null;
    date_of_experience: string | null;
    /** Absolute URL. */
    url: string;
    language: string | null;
    updated_at: string | null;
    likes_count: number | null;
    /** True while Trustpilot is still checking the review. Null when the page does not say. */
    is_pending: boolean | null;
    /** True for a review carried over from a profile merged into this one. Null when the page does not say. */
    is_merged: boolean | null;
    verification: {
      is_verified: boolean;
      /** Trustpilot's label: "verified", "invited", or "not-verified". */
      level: string | null;
      /** Collection channel, e.g. "Organic", "BasicLink", "AFSv2". */
      source: string | null;
      /** What the verification rests on, e.g. "invitation". */
      verification_source: string | null;
    } | null;
    reviewer: {
      reviewer_id: string | null;
      name: string | null;
      country: string | null;
      reviews_count: number | null;
      /** Reviews this reviewer has written of the same company, this one included. */
      company_reviews_count: number | null;
      image_url: string | null;
      is_verified: boolean | null;
      profile_url: string | null;
    } | null;
    reply: {
      text: string;
      published_at: string | null;
      updated_at: string | null;
    } | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TrustpilotSearchParams = {
  /** Business name or domain fragment Trustpilot search accepts. */
  q: string;
  /** `true` to keep claimed profiles. */
  claimed?: boolean;
  /** `3.0`, `4.0`, or `4.5`. A bare `4` becomes `4.0`. */
  min_trust_score?: number | string;
  /** `100`, `250`, or `500`. Other values are ignored by Trustpilot. */
  min_reviews?: number | string;
  /** Page to open, 1 to 100. Default 1. Send `page` or `cursor`, not both. */
  page?: number;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type TrustpilotSearchResponse = {
  /** Always "trustpilot". */
  engine: "trustpilot";
  /** Always "reviews". */
  family: "reviews";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    claimed: boolean;
    min_trust_score: "3.0" | "4.0" | "4.5" | (string & {}) | null;
    min_reviews: number | null;
    page: number;
  };
  /** Categories that match q: category, name, top_level_name. */
  categories: Array<{
    category: string;
    name: string | null;
    top_level_name: string | null;
  }>;
  /** Length of results[]. */
  count: number;
  /** Businesses that match, from Trustpilot's pagination block. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    business_id: string | null;
    name: string | null;
    domain: string | null;
    profile_url: string | null;
    website_url: string | null;
    logo_url: string | null;
    trust_score: number | null;
    stars: number | null;
    reviews_count: number | null;
    location: {
      address: string | null;
      city: string | null;
      zip_code: string | null;
      country: string | null;
    } | null;
    contact: {
      email: string | null;
      phone: string | null;
    } | null;
    categories: Array<{
      category: string;
      name: string | null;
      is_primary: boolean;
    }>;
    is_recommended: boolean | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TrustpilotCategoriesParams = {
  /** Trustpilot category id, e.g. `bank`. */
  category: string;
  /** ISO-2. `UK` is accepted as `GB`. */
  country?: string;
  /** `recommended` (default), `latest_review`, or `reviews_count`. */
  sort?: string;
  /** `true` to keep claimed profiles. */
  claimed?: boolean;
  /** `3.0`, `4.0`, or `4.5`. */
  min_trust_score?: number | string;
  /** Page to open, 1 to 500. Default 1. Send `page` or `cursor`, not both. */
  page?: number;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type TrustpilotCategoriesResponse = {
  /** Always "trustpilot". */
  engine: "trustpilot";
  /** Always "reviews". */
  family: "reviews";
  /** The request as resolved, with defaults filled in. */
  query: {
    category: string;
    country: string | null;
    sort: "recommended" | "latest_review" | "reviews_count" | (string & {}) | null;
    claimed: boolean;
    min_trust_score: "3.0" | "4.0" | "4.5" | (string & {}) | null;
    page: number;
  };
  /** The category: category, name, parent_category, businesses_count, url. */
  category: {
    category: string;
    name: string | null;
    parent_category: string | null;
    businesses_count: number | null;
    /** Absolute URL. */
    url: string;
  };
  /** Its parent category, same shape. */
  parent: {
    category: string;
    name: string | null;
    parent_category: string | null;
    businesses_count: number | null;
    /** Absolute URL. */
    url: string;
  } | null;
  /** Its top-level category, same shape. */
  top_level: {
    category: string;
    name: string | null;
    parent_category: string | null;
    businesses_count: number | null;
    /** Absolute URL. */
    url: string;
  } | null;
  /** Categories under it. */
  subcategories: Array<{
    category: string;
    name: string | null;
    parent_category: string | null;
    businesses_count: number | null;
    /** Absolute URL. */
    url: string;
  }>;
  /** Categories beside it under the same parent. */
  siblings: Array<{
    category: string;
    name: string | null;
    parent_category: string | null;
    businesses_count: number | null;
    /** Absolute URL. */
    url: string;
  }>;
  /** Length of results[]. */
  count: number;
  /** Businesses in the category after filters, from Trustpilot's pagination block. */
  total_results: number | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    business_id: string | null;
    name: string | null;
    domain: string | null;
    profile_url: string | null;
    website_url: string | null;
    logo_url: string | null;
    trust_score: number | null;
    stars: number | null;
    reviews_count: number | null;
    location: {
      address: string | null;
      city: string | null;
      zip_code: string | null;
      country: string | null;
    } | null;
    contact: {
      email: string | null;
      phone: string | null;
    } | null;
    categories: Array<{
      category: string;
      name: string | null;
      is_primary: boolean;
    }>;
    is_recommended: boolean | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TwitterSearchParams = {
  /** What to search for; X's search operators work. */
  q: string;
  /** `latest` or `top`. Default latest. */
  sort?: string;
  /** `photos` or `videos`: posts with that media only. */
  media?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type TwitterSearchResponse = {
  /** Always "twitter". */
  engine: "twitter";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    sort: "latest" | "top" | (string & {});
    media: "photos" | "videos" | (string & {}) | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** The post's numeric id; send it to Posts or Replies as `post`. */
    post_id: string;
    /** The post's page on X. */
    url: string;
    /** The text. */
    text: string;
    /** user_id, username, name, image, verified. */
    author: {
      user_id: string | null;
      /** The handle, without @: x.com/<username>. */
      username: string | null;
      name: string | null;
      image: string | null;
      verified: boolean | null;
    };
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** The language X detected, such as `en`. */
    lang: string | null;
    /** Likes. */
    likes: number | null;
    /** Reposts. */
    reposts: number | null;
    /** Replies. */
    replies: number | null;
    /** Quote posts. */
    quotes: number | null;
    /** Bookmarks. */
    bookmarks: number | null;
    /** Views; null where X shows none. */
    views: number | null;
    /** A reply to another post. */
    is_reply: boolean | null;
    /** The post this one answers. */
    in_reply_to_id: string | null;
    /** The thread's first post. */
    conversation_id: string | null;
    /** Pinned to the top of the account; null outside an account's posts. */
    pinned: boolean | null;
    /** Photos and videos: type, url, video_url (the video file), width, height. */
    media: Array<{
      /** "photo", "video" or "animated_gif". */
      type: string;
      /** The photo, or a video's preview image. */
      url: string;
      /** The video file; null for a photo. */
      video_url: string | null;
      width: number | null;
      height: number | null;
    }>;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TwitterProfileParams = {
  /** A username such as `NASA`, `@NASA`, or a link to the account. */
  username: string;
};

export type TwitterProfileResponse = {
  /** Always "twitter". */
  engine: "twitter";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    username: string;
  };
  profile: {
    user_id: string;
    username: string;
    /** Absolute URL. */
    url: string;
    name: string | null;
    bio: string | null;
    location: string | null;
    website: string | null;
    image: string | null;
    banner: string | null;
    /** ISO 8601, UTC. */
    joined_at: string | null;
    followers: number | null;
    following: number | null;
    posts_count: number | null;
    media_count: number | null;
    verified: boolean | null;
    private: boolean | null;
    pinned_post_ids: Array<string>;
  };
};

export type TwitterPostsParams = {
  /** A username such as `NASA`, `@NASA`, or a link to the account. */
  username: string;
  /** `true` to include its replies to others. Default false. */
  replies?: boolean;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type TwitterPostsResponse = {
  /** Always "twitter". */
  engine: "twitter";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    username: string;
    replies: boolean;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** The post's numeric id; send it to Posts or Replies as `post`. */
    post_id: string;
    /** The post's page on X. */
    url: string;
    /** The text. */
    text: string;
    /** user_id, username, name, image, verified. */
    author: {
      user_id: string | null;
      /** The handle, without @: x.com/<username>. */
      username: string | null;
      name: string | null;
      image: string | null;
      verified: boolean | null;
    };
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** The language X detected, such as `en`. */
    lang: string | null;
    /** Likes. */
    likes: number | null;
    /** Reposts. */
    reposts: number | null;
    /** Replies. */
    replies: number | null;
    /** Quote posts. */
    quotes: number | null;
    /** Bookmarks. */
    bookmarks: number | null;
    /** Views; null where X shows none. */
    views: number | null;
    /** A reply to another post. */
    is_reply: boolean | null;
    /** The post this one answers. */
    in_reply_to_id: string | null;
    /** The thread's first post. */
    conversation_id: string | null;
    /** Pinned to the top of the account; null outside an account's posts. */
    pinned: boolean | null;
    /** Photos and videos: type, url, video_url (the video file), width, height. */
    media: Array<{
      /** "photo", "video" or "animated_gif". */
      type: string;
      /** The photo, or a video's preview image. */
      url: string;
      /** The video file; null for a photo. */
      video_url: string | null;
      width: number | null;
      height: number | null;
    }>;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TwitterPostParams = {
  /** A post id such as `2129651839171780983`, or the post's link (x.com or twitter.com). */
  post: string;
};

export type TwitterPostResponse = {
  /** Always "twitter". */
  engine: "twitter";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    post_id: string;
  };
  post: {
    /** The post's numeric id: x.com/i/status/<post_id> opens it. */
    post_id: string;
    /** Absolute URL. */
    url: string;
    text: string;
    author: {
      user_id: string | null;
      /** The handle, without @: x.com/<username>. */
      username: string | null;
      name: string | null;
      image: string | null;
      verified: boolean | null;
    };
    /** ISO 8601, UTC. */
    published_at: string | null;
    lang: string | null;
    likes: number | null;
    reposts: number | null;
    replies: number | null;
    quotes: number | null;
    bookmarks: number | null;
    views: number | null;
    is_reply: boolean | null;
    /** The post this one answers; null when it starts a thread, or when the source does not say. */
    in_reply_to_id: string | null;
    /** The thread's first post. */
    conversation_id: string | null;
    /** Pinned to the top of the account; null outside an account's posts. */
    pinned: boolean | null;
    media: Array<{
      /** "photo", "video" or "animated_gif". */
      type: string;
      /** The photo, or a video's preview image. */
      url: string;
      /** The video file; null for a photo. */
      video_url: string | null;
      width: number | null;
      height: number | null;
    }>;
  };
};

export type TwitterRepliesParams = {
  /** A post id such as `2129651839171780983`, or the post's link (x.com or twitter.com). */
  post: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type TwitterRepliesResponse = {
  /** Always "twitter". */
  engine: "twitter";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    post_id: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** The post's numeric id; send it to Posts or Replies as `post`. */
    post_id: string;
    /** The post's page on X. */
    url: string;
    /** The text. */
    text: string;
    /** user_id, username, name, image, verified. */
    author: {
      user_id: string | null;
      /** The handle, without @: x.com/<username>. */
      username: string | null;
      name: string | null;
      image: string | null;
      verified: boolean | null;
    };
    /** ISO 8601 UTC. */
    published_at: string | null;
    /** The language X detected, such as `en`. */
    lang: string | null;
    /** Likes. */
    likes: number | null;
    /** Reposts. */
    reposts: number | null;
    /** Replies. */
    replies: number | null;
    /** Quote posts. */
    quotes: number | null;
    /** Bookmarks. */
    bookmarks: number | null;
    /** Views; null where X shows none. */
    views: number | null;
    /** A reply to another post. */
    is_reply: boolean | null;
    /** The post this one answers. */
    in_reply_to_id: string | null;
    /** The thread's first post. */
    conversation_id: string | null;
    /** Pinned to the top of the account; null outside an account's posts. */
    pinned: boolean | null;
    /** Photos and videos: type, url, video_url (the video file), width, height. */
    media: Array<{
      /** "photo", "video" or "animated_gif". */
      type: string;
      /** The photo, or a video's preview image. */
      url: string;
      /** The video file; null for a photo. */
      video_url: string | null;
      width: number | null;
      height: number | null;
    }>;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TwitterFollowersParams = {
  /** A username such as `NASA`, `@NASA`, or a link to the account. */
  username: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type TwitterFollowersResponse = {
  /** Always "twitter". */
  engine: "twitter";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    username: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** X's numeric account id. */
    user_id: string | null;
    /** The handle, without @. */
    username: string;
    /** The account's page on X. */
    url: string;
    /** The display name. */
    name: string | null;
    /** The bio. */
    bio: string | null;
    /** The location the account gives. */
    location: string | null;
    /** The profile picture, full size. */
    image: string | null;
    /** When the account was created, ISO 8601 UTC. */
    joined_at: string | null;
    /** Followers. */
    followers: number | null;
    /** Accounts it follows. */
    following: number | null;
    /** Shows a verified badge. */
    verified: boolean | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TwitterFollowingParams = {
  /** A username such as `NASA`, `@NASA`, or a link to the account. */
  username: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type TwitterFollowingResponse = {
  /** Always "twitter". */
  engine: "twitter";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    username: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** X's numeric account id. */
    user_id: string | null;
    /** The handle, without @. */
    username: string;
    /** The account's page on X. */
    url: string;
    /** The display name. */
    name: string | null;
    /** The bio. */
    bio: string | null;
    /** The location the account gives. */
    location: string | null;
    /** The profile picture, full size. */
    image: string | null;
    /** When the account was created, ISO 8601 UTC. */
    joined_at: string | null;
    /** Followers. */
    followers: number | null;
    /** Accounts it follows. */
    following: number | null;
    /** Shows a verified badge. */
    verified: boolean | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type TwitterUsersParams = {
  /** A name or keyword. */
  q: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type TwitterUsersResponse = {
  /** Always "twitter". */
  engine: "twitter";
  /** Always "social". */
  family: "social";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** Order across pages, from 1. */
    position: number;
    /** X's numeric account id. */
    user_id: string | null;
    /** The handle, without @. */
    username: string;
    /** The account's page on X. */
    url: string;
    /** The display name. */
    name: string | null;
    /** The bio. */
    bio: string | null;
    /** The location the account gives. */
    location: string | null;
    /** The profile picture, full size. */
    image: string | null;
    /** When the account was created, ISO 8601 UTC. */
    joined_at: string | null;
    /** Followers. */
    followers: number | null;
    /** Accounts it follows. */
    following: number | null;
    /** Shows a verified badge. */
    verified: boolean | null;
  }>;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
};

export type YoutubeSearchParams = {
  /** The search, as typed into YouTube. */
  q: string;
  /** `video`, `channel`, `playlist`, or `all`. Default `video`. */
  type?: string;
  /** `relevance` (the default) or `popularity`, most viewed first. */
  sort_by?: string;
  /** Only videos uploaded `today`, this `week`, this `month`, or this `year`. Needs type `video` or `all`. */
  upload_date?: string;
  /** `short` (under 3 minutes), `medium` (3 to 20 minutes), or `long` (over 20 minutes). Needs type `video` or `all`. */
  duration?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type YoutubeSearchResponse = {
  /** Always "youtube". */
  engine: "youtube";
  /** Always "video". */
  family: "video";
  /** The request as resolved, with defaults filled in. */
  query: {
    q: string;
    type: "video" | "channel" | "playlist" | "all" | (string & {});
    sort_by: "relevance" | "popularity" | (string & {});
    upload_date: "today" | "week" | "month" | "year" | (string & {}) | null;
    duration: "short" | "medium" | "long" | (string & {}) | null;
  };
  /** Length of results[]. */
  count: number;
  /** YouTube’s estimate of how many results the search has. */
  total_results: number | null;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    type: "video";
    position: number;
    video_id: string;
    title: string;
    /** Absolute URL. */
    url: string;
    thumbnail: string | null;
    /** As YouTube prints it, "1:00:06". Null on a live stream. */
    duration: string | null;
    duration_seconds: number | null;
    views: number | null;
    /** As YouTube prints it, "6 years ago". */
    published: string | null;
    /** When, counted back from the age YouTube prints; estimated to `published_precision`. */
    published_at: string | null;
    published_precision: "minute" | "hour" | "day" | "week" | "month" | "year" | (string & {}) | null;
    snippet: string | null;
    live: boolean | null;
    channel: {
      channel_id: string | null;
      name: string | null;
      handle: string | null;
      url: string | null;
      verified: boolean | null;
    } | null;
  } | {
    type: "channel";
    position: number;
    channel_id: string;
    name: string;
    handle: string | null;
    /** Absolute URL. */
    url: string;
    thumbnail: string | null;
    description: string | null;
    subscribers: number | null;
    verified: boolean;
  } | {
    type: "playlist";
    position: number;
    playlist_id: string;
    title: string;
    /** Absolute URL. */
    url: string;
    thumbnail: string | null;
    videos_count: number | null;
    channel: {
      channel_id: string | null;
      name: string | null;
      handle: string | null;
      url: string | null;
      verified: boolean | null;
    } | null;
  }>;
};

export type YoutubeVideoParams = {
  /** The 11-character id, such as `dQw4w9WgXcQ`, or a watch, shorts, embed, live, or youtu.be link. */
  video_id: string;
};

export type YoutubeVideoResponse = {
  /** Always "youtube". */
  engine: "youtube";
  /** Always "video". */
  family: "video";
  /** The request as resolved, with defaults filled in. */
  query: {
    video_id: string;
  };
  video: {
    video_id: string;
    title: string;
    /** Absolute URL. */
    url: string;
    description: string | null;
    /** As YouTube prints it, "1:00:06". Null on a live stream. */
    duration: string | null;
    duration_seconds: number | null;
    views: number | null;
    likes: number | null;
    /** Rounded as YouTube prints it beside the comments, 9.5K. */
    comments_count: number | null;
    published_at: string | null;
    category: string | null;
    keywords: Array<string>;
    thumbnail: string | null;
    live: boolean | null;
    family_safe: boolean | null;
    unlisted: boolean | null;
    channel: {
      channel_id: string | null;
      name: string | null;
      handle: string | null;
      url: string | null;
      verified: boolean | null;
      subscribers: number | null;
    };
  };
};

export type YoutubeChannelParams = {
  /** An @handle such as `@nasa`, a channel id starting with `UC`, or a link to the channel. */
  channel: string;
  /** Only videos published at or after this date (`2026-11-01`, from midnight UTC) or time (`2026-11-01T09:00:00Z`). published_at is counted back from the age YouTube prints ("3 weeks ago"), so the cut is as fine as published_precision. Paging stops once a page reaches older ones (next_cursor is null), so a pull of what is new since your last run ends by itself. A call costs the same with it. */
  newer_than?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type YoutubeChannelResponse = {
  /** Always "youtube". */
  engine: "youtube";
  /** Always "video". */
  family: "video";
  /** The request as resolved, with defaults filled in. */
  query: {
    /** The channel's path: @handle or channel/UC…. */
    channel: string;
    /** Only items published at or after this time (ISO 8601, UTC) came back; null when unset. */
    newer_than: string | null;
  };
  /** Length of results[]. */
  count: number;
  /** Always null: the source does not show a total. */
  total_results: number | null;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** 1-based rank across pages, newest first. */
    position: number;
    /** Pass it to Video, Comments, or Transcript. */
    video_id: string;
    /** Video title. */
    title: string;
    /** Link to the video. */
    url: string;
    /** The largest picture YouTube lists for the video. */
    thumbnail: string | null;
    /** Length as printed, such as 40:44. */
    duration: string | null;
    /** duration in seconds. */
    duration_seconds: number | null;
    /** Views, rounded as YouTube prints them (2.7M). */
    views: number | null;
    /** Age as YouTube prints it, such as 4 weeks ago. */
    published: string | null;
    /** When, counted back from the age YouTube prints; estimated to `published_precision`. */
    published_at: string | null;
    published_precision: "minute" | "hour" | "day" | "week" | "month" | "year" | (string & {}) | null;
  }>;
  /** channel_id, name, handle, url, description, subscribers and videos_count (rounded as printed), avatar, banner, keywords, family_safe, rss_url. Null on a continued page. */
  channel: {
    channel_id: string;
    name: string;
    handle: string | null;
    /** Absolute URL. */
    url: string;
    description: string | null;
    subscribers: number | null;
    videos_count: number | null;
    avatar: string | null;
    banner: string | null;
    keywords: string | null;
    family_safe: boolean | null;
    rss_url: string | null;
  } | null;
};

export type YoutubeCommentsParams = {
  /** The 11-character id, such as `dQw4w9WgXcQ`, or a watch, shorts, embed, live, or youtu.be link. */
  video_id: string;
  /** `top` or `newest`. Default `top`. */
  sort_by?: string;
  /** `next_cursor` from the previous response. Send it with the same other parameters. */
  cursor?: string;
};

export type YoutubeCommentsResponse = {
  /** Always "youtube". */
  engine: "youtube";
  /** Always "video". */
  family: "video";
  /** The request as resolved, with defaults filled in. */
  query: {
    video_id: string;
    sort_by: "top" | "newest" | (string & {});
  };
  /** Length of results[]. */
  count: number;
  /** The video’s comment count, replies included. Null on a continued page. */
  total_results: number | null;
  /** Send it back as `cursor`, with the same other parameters, for the next page. Null on the last page. */
  next_cursor: string | null;
  /** This page of results. Item shape is below. */
  results: Array<{
    /** 1-based rank across pages. */
    position: number;
    /** YouTube's id for the comment. */
    comment_id: string;
    /** The comment, with its line breaks. */
    text: string;
    /** Age as YouTube prints it, such as 7 years ago (edited). */
    published: string | null;
    /** When, counted back from the age YouTube prints; estimated to `published_precision`. */
    published_at: string | null;
    published_precision: "minute" | "hour" | "day" | "week" | "month" | "year" | (string & {}) | null;
    /** Likes, rounded as YouTube prints them (14K). */
    likes: number;
    /** Replies under the comment. The replies themselves are not returned. */
    replies_count: number;
    /** channel_id, name (the @handle), verified, creator (true for the video's own channel). */
    author: {
      channel_id: string | null;
      name: string | null;
      verified: boolean | null;
      /** The video's own channel wrote it; null when not known. */
      creator: boolean | null;
    };
  }>;
};

export type YoutubeTranscriptParams = {
  /** The 11-character id, such as `dQw4w9WgXcQ`, or a watch, shorts, embed, live, or youtu.be link. */
  video_id: string;
  /** Caption language code, such as `en`, `de`, or `pt-BR`. `pt` also matches `pt-BR`. Default: English, else the first uploaded track. */
  language?: string;
};

export type YoutubeTranscriptResponse = {
  /** Always "youtube". */
  engine: "youtube";
  /** Always "video". */
  family: "video";
  /** The request as resolved, with defaults filled in. */
  query: {
    video_id: string;
    language: string | null;
  };
  transcript: {
    language: string;
    kind: "manual" | "auto" | (string & {});
    text: string;
    segments: Array<{
      start_ms: number;
      duration_ms: number;
      text: string;
    }>;
  };
};
