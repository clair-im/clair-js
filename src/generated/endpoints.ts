// Generated from https://clair.im/openapi by scripts/generate.mjs. Do not edit.

import type { RequestOptions } from "../client.js";
import type * as t from "./types.js";

/** One method per endpoint, named after its path: `/v1/google-maps/search` is `googleMaps.search`. */
export abstract class Endpoints {
  abstract get<T>(path: string, params?: object, options?: RequestOptions): Promise<T>;

  readonly amazon = {
    /**
     * Products: `GET /v1/amazon/search`
     *
     * q maps to Amazon's k parameter. category_id limits results to one browse node; seller_id to one seller's listings, as on their storefront. Price, brand, Prime, rating, condition, and deal filters map to Amazon's own search refinements. Sponsored cards are kept and flagged with sponsored: true.
     *
     * - GET /v1/amazon/search?q=mechanical+keyboard
     *
     * - GET /v1/amazon/search?category_id=12879431&sort_by=reviews
     *
     * - GET /v1/amazon/search?q=wireless+mouse&brand=Logitech&max_price=30&prime=true
     *
     * - GET /v1/amazon/search?seller_id=AWZI6BA70DZZD
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    search: (params: t.AmazonSearchParams = {}, options?: RequestOptions): Promise<t.AmazonSearchResponse> =>
      this.get("/v1/amazon/search", params, options),

    /**
     * Product Details: `GET /v1/amazon/product`
     *
     * Price, availability, monthly sales, Amazon's review summary with the aspects reviews mention, gallery, bullets, description, breadcrumb categories, best-sellers rank, specification tables, identifiers, variants, and book formats from one product page.
     *
     * - GET /v1/amazon/product?asin=B0CF3VGQFL
     *
     * Response time: 2–5 s typical, 60 s limit. Page fetch.
     */
    product: (params: t.AmazonProductParams, options?: RequestOptions): Promise<t.AmazonProductResponse> =>
      this.get("/v1/amazon/product", params, options),

    /**
     * Reviews: `GET /v1/amazon/reviews`
     *
     * Reads the reviews a product page shows, up to about 13. country=us is not supported: it returns 400 without a charge. The other nine marketplaces work. The product page shows only its top reviews, so there is no page parameter.
     *
     * - GET /v1/amazon/reviews?asin=B0CF3VGQFL&country=ca
     *
     * Response time: 2–4 s typical, 60 s limit. Page fetch.
     */
    reviews: (params: t.AmazonReviewsParams, options?: RequestOptions): Promise<t.AmazonReviewsResponse> =>
      this.get("/v1/amazon/reviews", params, options),

    /**
     * Offers: `GET /v1/amazon/offers`
     *
     * Reads Amazon's all-offers panel: condition, price, delivery, ships-from, and the seller with their rating.
     *
     * - GET /v1/amazon/offers?asin=1098145356
     *
     * Response time: 2–4 s typical, 60 s limit. Page fetch.
     */
    offers: (params: t.AmazonOffersParams, options?: RequestOptions): Promise<t.AmazonOffersResponse> =>
      this.get("/v1/amazon/offers", params, options),

    /**
     * GTIN Lookup: `GET /v1/amazon/lookup`
     *
     * Searches amazon.com for the barcode and returns the matching product cards.
     *
     * - GET /v1/amazon/lookup?gtin=9781098145354
     *
     * Response time: 2–4 s typical, 60 s limit. Page fetch.
     */
    lookup: (params: t.AmazonLookupParams, options?: RequestOptions): Promise<t.AmazonLookupResponse> =>
      this.get("/v1/amazon/lookup", params, options),

    /**
     * Seller Profiles: `GET /v1/amazon/seller`
     *
     * Reads the seller's page. seller_id comes from GET /v1/amazon/offers.
     *
     * - GET /v1/amazon/seller?seller_id=AWZI6BA70DZZD
     *
     * Response time: 1–3 s typical, 60 s limit. Page fetch.
     */
    seller: (params: t.AmazonSellerParams, options?: RequestOptions): Promise<t.AmazonSellerResponse> =>
      this.get("/v1/amazon/seller", params, options),

    /**
     * Best Sellers: `GET /v1/amazon/bestsellers`
     *
     * Reads one Best Sellers page: 30 ranked products per page, 2 pages per category, plus its subcategories.
     *
     * - GET /v1/amazon/bestsellers?category=electronics
     *
     * - GET /v1/amazon/bestsellers?category=electronics&node_id=281407&page=2
     *
     * Response time: 1–3 s typical, 60 s limit. Page fetch.
     */
    bestsellers: (params: t.AmazonBestsellersParams, options?: RequestOptions): Promise<t.AmazonBestsellersResponse> =>
      this.get("/v1/amazon/bestsellers", params, options),

    /**
     * Categories: `GET /v1/amazon/categories`
     *
     * Without parameters, lists top-level departments. With category and node_id, lists that node's children.
     *
     * - GET /v1/amazon/categories
     *
     * - GET /v1/amazon/categories?category=electronics
     *
     * Response time: 1–3 s typical, 60 s limit. Page fetch.
     */
    categories: (params: t.AmazonCategoriesParams = {}, options?: RequestOptions): Promise<t.AmazonCategoriesResponse> =>
      this.get("/v1/amazon/categories", params, options),
  };

  readonly ap = {
    /**
     * Headlines: `GET /v1/ap/search`
     *
     * Pass q, section, or topic, not several. Search pages with page (1 to 20) or cursor. A section or topic hub is one page, so it takes neither. Listing authors[] is empty. Search cards carry a summary; section and topic cards rarely do.
     *
     * - GET /v1/ap/search
     *
     * - GET /v1/ap/search?section=us-news
     *
     * - GET /v1/ap/search?q=hurricane&sort=newest&page=1
     *
     * Response time: 1–2 s typical, 60 s limit. Page fetch.
     */
    search: (params: t.ApSearchParams = {}, options?: RequestOptions): Promise<t.ApSearchResponse> =>
      this.get("/v1/ap/search", params, options),

    /**
     * Articles: `GET /v1/ap/article`
     *
     * url must be an https://apnews.com/article/ link. Authors and tags live on this page.
     *
     * - GET /v1/ap/article?url=
     *
     * - access is always free. highlights is always empty.
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    article: (params: t.ApArticleParams, options?: RequestOptions): Promise<t.ApArticleResponse> =>
      this.get("/v1/ap/article", params, options),
  };

  readonly bloomberg = {
    /**
     * Headlines: `GET /v1/bloomberg/search`
     *
     * Omit q for a section rail (latest by default). With q, page is 1 to 50. Either way, next_cursor sent back as cursor opens the next page. Search hits may have premium: null.
     *
     * - GET /v1/bloomberg/search
     *
     * - GET /v1/bloomberg/search?section=markets
     *
     * - GET /v1/bloomberg/search?q=inflation&sort=newest&page=1
     *
     * Response time: 1–2 s typical, 40 s limit. Page fetch.
     */
    search: (params: t.BloombergSearchParams = {}, options?: RequestOptions): Promise<t.BloombergSearchResponse> =>
      this.get("/v1/bloomberg/search", params, options),

    /**
     * Articles: `GET /v1/bloomberg/article`
     *
     * url must be a bloomberg.com /news/articles/ link. Metered stories return public paragraphs and body_truncated true.
     *
     * - GET /v1/bloomberg/article?url=
     *
     * - Read article.paragraphs, access, and body_truncated.
     *
     * Response time: 1–3 s typical, 40 s limit. Page fetch.
     */
    article: (params: t.BloombergArticleParams, options?: RequestOptions): Promise<t.BloombergArticleResponse> =>
      this.get("/v1/bloomberg/article", params, options),
  };

  /**
   * Website Contacts: `GET /v1/contacts`
   *
   * The company's own website, read live. The home page first, then up to seven pages it links to on the same site, contact and imprint pages first. Every email, phone, profile, and address lists the pages it came from. Nothing is guessed: an address that is not on the site is not returned.
   *
   * - GET /v1/contacts?domain=stripe.com
   *
   * - GET /v1/contacts?domain=https://www.gitlab.com/&pages=3&match_email_domain=true
   *
   * - One website is one item, whatever it publishes. A site that does not load is not charged.
   *
   * Response time: 1–4 s typical, 45 s limit. Page fetch.
   */
  readonly contacts = (params: t.ContactsParams, options?: RequestOptions): Promise<t.ContactsResponse> =>
    this.get("/v1/contacts", params, options);

  /**
   * Domain Profile: `GET /v1/domain`
   *
   * Runs live DNS lookups (A, AAAA, MX, NS, TXT SPF/DMARC), queries official RDAP registration data, and inspects the site's headers, homepage signatures, robots.txt, sitemap.xml, and llms.txt. Built for B2B lead enrichment, security triage, and AI research agents.
   *
   * - GET /v1/domain?domain=vercel.com
   *
   * - GET /v1/domain?domain=https://linear.app
   *
   * Response time: 1–3 s typical, 25 s limit. Page fetch.
   */
  readonly domain = (params: t.DomainParams, options?: RequestOptions): Promise<t.DomainResponse> =>
    this.get("/v1/domain", params, options);

  readonly facebook = {
    /**
     * Pages: `GET /v1/facebook/page`
     *
     * page takes a username such as NASA, a numeric id, or a facebook.com link, profile.php?id= links included. A business's intro adds its phone, email, address, price range, and rating. page_id is the id the Ad Library knows the Page by: pass it to Ads for the Page's ads. A Page or profile that does not exist, or is not public, returns 404.
     *
     * - GET /v1/facebook/page?page=NASA
     *
     * - GET /v1/facebook/page?page=https://www.facebook.com/BluestoneLane
     *
     * Response time: 1–6 s typical, 40 s limit. Page fetch.
     */
    page: (params: t.FacebookPageParams, options?: RequestOptions): Promise<t.FacebookPageResponse> =>
      this.get("/v1/facebook/page", params, options),

    /**
     * Posts: `GET /v1/facebook/posts`
     *
     * page takes the same username, id, or link as Pages. Each request returns about ten posts, newest first; send next_cursor back as cursor for the ten before them. Reaction, comment, and share counts are exact. Photos and videos come with their links, which Facebook signs and which stop working after a few days. Comments returns a post's top comments.
     *
     * - GET /v1/facebook/posts?page=NASA
     *
     * - GET /v1/facebook/posts?page=NASA&cursor=<next_cursor>
     *
     * Response time: 5–32 s typical, 60 s limit. Page fetch: Facebook loads a timeline a few posts at a time, so the page is fetched and its posts are paged in, ten to a request.
     */
    posts: (params: t.FacebookPostsParams, options?: RequestOptions): Promise<t.FacebookPostsResponse> =>
      this.get("/v1/facebook/posts", params, options),

    /**
     * Comments: `GET /v1/facebook/comments`
     *
     * post takes a link to a post or photo on a Page, a profile, or a public group: a /posts/ link as Posts returns it, a permalink.php or story.php link, or a photo link. A request returns the ten or so most relevant comments Facebook shows on the post page and no next_cursor; total_results is how many the post has. Replies are not read, only how many each comment has. Reels and videos are not supported. A post that does not exist, or is not public, returns 404.
     *
     * - GET /v1/facebook/comments?post=https://www.facebook.com/NASA/posts/pfbid02agzdfha1rfxszzJ1uK6TnN5oyL5wwNMNTrrUTyzj1aQZF9oZ2qfw3bLoHeJwhgw1l
     *
     * Response time: 1–8 s typical, 40 s limit. Page fetch.
     */
    comments: (params: t.FacebookCommentsParams, options?: RequestOptions): Promise<t.FacebookCommentsResponse> =>
      this.get("/v1/facebook/comments", params, options),

    /**
     * Post Details: `GET /v1/facebook/post`
     *
     * post takes a link to a post or photo, as Posts returns it in results[].url. The post comes back shaped as a Posts result: its text, photos and video, reaction counts by type, comment and share counts, and its author. A post that does not exist, or is not public, returns 404 and is not charged. Its comments are the Comments endpoint.
     *
     * - GET /v1/facebook/post?post=https://www.facebook.com/NASA/posts/pfbid02agzdfha1rfxszzJ1uK6TnN5oyL5wwNMNTrrUTyzj1aQZF9oZ2qfw3bLoHeJwhgw1l
     *
     * Response time: 1–6 s typical, 60 s limit. Page fetch.
     */
    post: (params: t.FacebookPostParams, options?: RequestOptions): Promise<t.FacebookPostResponse> =>
      this.get("/v1/facebook/post", params, options),

    /**
     * Reels: `GET /v1/facebook/reels`
     *
     * One page of about ten reels from a page or profile, newest first: each reel's caption, date, duration, cover image, video file, and views, likes, comments, and shares where Facebook shows them. A page with no reels returns an empty list. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/facebook/reels?page=natgeo
     *
     * Response time: 2–10 s typical, 60 s limit. Page fetch.
     */
    reels: (params: t.FacebookReelsParams, options?: RequestOptions): Promise<t.FacebookReelsResponse> =>
      this.get("/v1/facebook/reels", params, options),

    /**
     * Ads: `GET /v1/facebook/ads`
     *
     * Searches the Ad Library as its website does: query by keyword, page_id for one Page's ads (Facebook Pages returns a Page's page_id), or both. Each request returns about fifty ads; send next_cursor back as cursor for the next fifty. total_results is the Library's own count, which stops at 50,000 (50001 means more). Ads run on Facebook, Instagram, Messenger, Threads, and the Audience Network alike. ad_type=political searches political and issue ads, which carry who paid for them, spend, impressions, and reach; from and to keep the ads that ran in a date window.
     *
     * - GET /v1/facebook/ads?query=running%20shoes
     *
     * - GET /v1/facebook/ads?page_id=20409006880&active_status=all
     *
     * - GET /v1/facebook/ads?query=coffee&country=GB&media_type=video
     *
     * - GET /v1/facebook/ads?query=climate&ad_type=political&active_status=all&from=2026-11-01&to=2026-11-30
     *
     * Response time: 5–14 s typical, 60 s limit. Page fetch: The Ad Library shows thirty ads and loads the rest ten at a time, so the search is fetched and its ads are paged in, fifty to a request.
     */
    ads: (params: t.FacebookAdsParams = {}, options?: RequestOptions): Promise<t.FacebookAdsResponse> =>
      this.get("/v1/facebook/ads", params, options),
  };

  readonly glassdoor = {
    /**
     * Jobs: `GET /v1/glassdoor/jobs`
     *
     * Public job cards only. job_type, workplace_type, pay band, and skills come from Glassdoor’s embedded listing data. location uses locKeyword, not Glassdoor’s IL/IC slug.
     *
     * - GET /v1/glassdoor/jobs?q=software+engineer
     *
     * - workplace_type=remote adds remoteWorkType=1. page is 1 to 10; next_cursor opens the next page.
     *
     * Response time: 1–7 s typical, 90 s limit. Page fetch.
     */
    jobs: (params: t.GlassdoorJobsParams, options?: RequestOptions): Promise<t.GlassdoorJobsResponse> =>
      this.get("/v1/glassdoor/jobs", params, options),

    /**
     * Job Details: `GET /v1/glassdoor/job`
     *
     * job_id is the numeric listing id from a search result.
     *
     * - GET /v1/glassdoor/job?job_id=1010264063760
     *
     * Response time: 24–40 s typical, 70 s limit. Browser render: Glassdoor only shows a job inside a browser, and its job page is slow to load there.
     */
    job: (params: t.GlassdoorJobParams, options?: RequestOptions): Promise<t.GlassdoorJobResponse> =>
      this.get("/v1/glassdoor/job", params, options),

    /**
     * Company Search: `GET /v1/glassdoor/companies`
     *
     * Returns employer_id and slug for Company and Salaries. The slug is case-sensitive; take it from here rather than guessing it.
     *
     * - GET /v1/glassdoor/companies?q=stripe
     *
     * Response time: 1–4 s typical, 70 s limit. Page fetch.
     */
    companies: (params: t.GlassdoorCompaniesParams, options?: RequestOptions): Promise<t.GlassdoorCompaniesResponse> =>
      this.get("/v1/glassdoor/companies", params, options),

    /**
     * Company Profiles: `GET /v1/glassdoor/company`
     *
     * Reads the employer’s public reviews page. latest_reviews holds the newest reviews the page shows (usually 3); older reviews are not returned.
     *
     * - GET /v1/glassdoor/company?employer_id=9079&slug=Google
     *
     * Response time: 13–36 s typical, 90 s limit. Page fetch: Glassdoor guards its company pages with a bot check, and getting a page past it takes about 35 seconds.
     */
    company: (params: t.GlassdoorCompanyParams = {}, options?: RequestOptions): Promise<t.GlassdoorCompanyResponse> =>
      this.get("/v1/glassdoor/company", params, options),

    /**
     * Salaries: `GET /v1/glassdoor/salaries`
     *
     * Base and total pay P10–P90 for each job title, in Glassdoor’s order (most reported first). 10 titles per page, up to page 20. Figures are Glassdoor’s estimates from reported salaries, for the employer’s home country unless location names one of the states or cities in locations[].
     *
     * - GET /v1/glassdoor/salaries?employer_id=9079&slug=Google&page=2
     *
     * - GET /v1/glassdoor/salaries?employer_id=9079&slug=Google&location=London
     *
     * - next_cursor opens the next page, and is null after page 20.
     *
     * Response time: 13–38 s typical, 90 s limit. Page fetch: Glassdoor guards its company pages with a bot check, and getting a page past it takes about 35 seconds.
     */
    salaries: (params: t.GlassdoorSalariesParams = {}, options?: RequestOptions): Promise<t.GlassdoorSalariesResponse> =>
      this.get("/v1/glassdoor/salaries", params, options),
  };

  readonly googleAds = {
    /**
     * Ads: `GET /v1/google-ads/ads`
     *
     * One page of 40 ads from the Ads Transparency Center, the newest shown first as the Center lists them. advertiser_id takes an id from Advertisers or a link to the advertiser in the Center; domain takes the site the ads lead to, and finds every advertiser that runs ads for it. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/google-ads/ads?advertiser_id=AR16735076323512287233
     *
     * - GET /v1/google-ads/ads?domain=nike.com&region=GB&format=video
     *
     * - from and to go together and reach back one year: the Center filters dates no further. An ad counts when it was shown at some point in the range.
     *
     * - total_results is the lower end of the Center's count, which it gives as a range (total_range).
     *
     * Response time: 1–3 s typical, 40 s limit. Page fetch.
     */
    ads: (params: t.GoogleAdsAdsParams = {}, options?: RequestOptions): Promise<t.GoogleAdsAdsResponse> =>
      this.get("/v1/google-ads/ads", params, options),

    /**
     * Advertisers: `GET /v1/google-ads/advertisers`
     *
     * Up to 50 advertisers whose verified name matches q, the ones with the most ads first, so the brand you mean comes before small advertisers with a similar name. Send an advertiser_id to Ads.
     *
     * - GET /v1/google-ads/advertisers?q=nike
     *
     * Response time: 1–3 s typical, 40 s limit. Page fetch.
     */
    advertisers: (params: t.GoogleAdsAdvertisersParams, options?: RequestOptions): Promise<t.GoogleAdsAdvertisersResponse> =>
      this.get("/v1/google-ads/advertisers", params, options),
  };

  /**
   * Answers: `GET /v1/google-ai-mode`
   *
   * Asks the question in Google's AI Mode tab. Product cards, a product's name linked to some page that mentions it, are not counted as sources.
   *
   * - GET /v1/google-ai-mode?q=best project management software for small teams
   *
   * - GET /v1/google-ai-mode?q=best crm for startups&country=gb
   *
   * Response time: 10–40 s typical, 85 s limit. Live AI answer: AI Mode writes its answer after the page loads; the request waits until its text stops growing.
   */
  readonly googleAiMode = (params: t.GoogleAiModeParams, options?: RequestOptions): Promise<t.GoogleAiModeResponse> =>
    this.get("/v1/google-ai-mode", params, options);

  /**
   * AI Overviews: `GET /v1/google-ai-overview`
   *
   * Searches Google and reads the AI Overview above the results, the part behind Show more included. Google shows one on some searches only, so answer is null on the rest; that is a successful, billed request. Product cards are not counted as sources.
   *
   * - GET /v1/google-ai-overview?q=best project management software for small teams
   *
   * - GET /v1/google-ai-overview?q=best crm for startups&country=gb
   *
   * Response time: 10–35 s typical, 75 s limit. Live AI answer: The AI Overview is written into the results page after it loads; the request waits until its text stops growing.
   */
  readonly googleAiOverview = (params: t.GoogleAiOverviewParams, options?: RequestOptions): Promise<t.GoogleAiOverviewResponse> =>
    this.get("/v1/google-ai-overview", params, options);

  readonly googleMaps = {
    /**
     * Places: `GET /v1/google-maps/search`
     *
     * One Maps results list per request: 20 places, or up to 120 with places, the most Google lists for one search; Google ends some lists sooner. Repeats removed. Put the area in q, or pass latitude and longitude to search around a point. Phone and website come with most places, storefronts (cafés, restaurants, dentists) included; price, the week's hours, and reviews are on GET /v1/google-maps/place. For more than one list holds, Area Search (GET /v1/google-maps/area) searches a square as a grid of tiles.
     *
     * - GET /v1/google-maps/search?q=plumbers+in+Denver
     *
     * - GET /v1/google-maps/search?q=dentist&latitude=41.8781&longitude=-87.6298&zoom=15&places=120
     *
     * - No paging: one call returns the whole list, so there is no page or cursor and next_cursor is always null. places sets how many it loads.
     *
     * Response time: 1–5 s typical, 90 s limit. Page fetch: Maps' results list, 20 places a request, with the requests for more places sent at once. No browser.
     */
    search: (params: t.GoogleMapsSearchParams, options?: RequestOptions): Promise<t.GoogleMapsSearchResponse> =>
      this.get("/v1/google-maps/search", params, options),

    /**
     * Area Search: `GET /v1/google-maps/area`
     *
     * Searches a square around latitude and longitude, radius_km to each side, as a grid of Maps searches, and returns each place inside the square once. The square is searched first; a part whose list was full is split into four and searched again closer in, twice at most, so a call searches 1 to 21 map tiles. A sparse area is one tile. Put only the category in q (dentist, not dentist in Chicago): a q that names a place searches that place from every tile. Phone and website come with most places. tiles says how many tiles were searched and how many did not load.
     *
     * - GET /v1/google-maps/area?q=dentist&latitude=41.8818&longitude=-87.6298&radius_km=3
     *
     * - One tile takes a few seconds; a dense square, up to 21 tiles in three rounds, takes longer.
     *
     * - Billed per map tile searched, 1 to 21; a tile that did not load is free.
     *
     * Response time: 2–20 s typical, 150 s limit. Page fetch: Each map tile is a Maps search for up to 120 places. A full tile is split into four and searched again, in up to three rounds.
     */
    area: (params: t.GoogleMapsAreaParams, options?: RequestOptions): Promise<t.GoogleMapsAreaResponse> =>
      this.get("/v1/google-maps/area", params, options),

    /**
     * Place Details: `GET /v1/google-maps/place`
     *
     * place_id comes from a search result or any Google Places source. place.view is full or limited: the limited view has no review count, histogram, or reviews. reviews are up to five Google shows first, with their full text, the minute they were posted, and the owner's reply. review_topics is usually empty.
     *
     * - GET /v1/google-maps/place?place_id=ChIJszGcvzV0bIcR3_6j5Gru8sM
     *
     * - Returns 404 not_found when Google Maps has no place with that id.
     *
     * Response time: 1–3 s typical, 60 s limit. Page fetch: Maps' own data for the place, its hours and reviews included, in one request. No browser.
     */
    place: (params: t.GoogleMapsPlaceParams, options?: RequestOptions): Promise<t.GoogleMapsPlaceResponse> =>
      this.get("/v1/google-maps/place", params, options),

    /**
     * Leads: `GET /v1/google-maps/contacts`
     *
     * Searches Maps for q in location and returns up to 20 places, each with its listing (title, place_id, coordinates, rating, category, address, phone, website) and what its website publishes: emails, other phone numbers, and links to its Facebook, Instagram, LinkedIn, X, TikTok, and YouTube. A place whose website lists no email still comes, with emails empty.
     *
     * - GET /v1/google-maps/contacts?q=dentist&location=Denver, USA
     *
     * - Takes 5 to 15 s. A website that has not answered within 20 s comes back with empty emails, phones, and social.
     *
     * Response time: 5–15 s typical, 75 s limit. Page fetch.
     */
    contacts: (params: t.GoogleMapsContactsParams, options?: RequestOptions): Promise<t.GoogleMapsContactsResponse> =>
      this.get("/v1/google-maps/contacts", params, options),
  };

  /**
   * Articles: `GET /v1/google-news`
   *
   * A listing is one page. Keyword search reads up to 10 pages of about 10 results: next_cursor, sent back as cursor, opens the next one. Results carry the publisher url and google_url.
   *
   * - GET /v1/google-news
   *
   * - GET /v1/google-news?topic=WORLD&country=us
   *
   * - GET /v1/google-news?q=inflation&when=1h
   *
   * - GET /v1/google-news?q=inflation&when=1h&page=2
   *
   * - With q: Google Search's News tab. Otherwise news.google.com, in order story_token, publication_token, topic_token, location, topic, else /home.
   *
   * Response time: 4–19 s typical, 60 s limit. Page fetch.
   */
  readonly googleNews = (params: t.GoogleNewsParams = {}, options?: RequestOptions): Promise<t.GoogleNewsResponse> =>
    this.get("/v1/google-news", params, options);

  /**
   * Search Results: `GET /v1/google-search`
   *
   * One Google results page per request. Organic hits come with real destination URLs, source, date, and sitelinks. Page size is 10 organic results. next_cursor, sent back as cursor, opens the next 10 hits; page opens one directly (page 10 is start=90).
   *
   * - GET /v1/google-search
   *
   * - q is required. language is the interface language; country sets where the search is made from (default us).
   *
   * - page is 1 to 10, default 1. Each page is one request.
   *
   * Response time: 6–21 s typical, 60 s limit. Page fetch.
   */
  readonly googleSearch = (params: t.GoogleSearchParams, options?: RequestOptions): Promise<t.GoogleSearchResponse> =>
    this.get("/v1/google-search", params, options);

  /**
   * Trends Reports: `GET /v1/google-trends`
   *
   * One Trends report per request, as the explore page draws it. Several keywords are compared on one scale, as Trends compares them. Values are relative (0 to 100), not search volumes.
   *
   * - GET /v1/google-trends
   *
   * - q is required: one keyword, or up to five separated by commas.
   *
   * - geo is a country or region code (US, US-CA); leave it out for worldwide. date is one of Trends' ranges (default today 12-m) or two dates.
   *
   * - A keyword with too little data returns interest_over_time null, and the call is not charged.
   *
   * Response time: 3–10 s typical, 60 s limit. Page fetch: The charts come from Trends' own API: one call lists them, then every chart is fetched at once. Trends refuses calls from one address often, and a refused call is sent again from another.
   */
  readonly googleTrends = (params: t.GoogleTrendsParams, options?: RequestOptions): Promise<t.GoogleTrendsResponse> =>
    this.get("/v1/google-trends", params, options);

  readonly indeed = {
    /**
     * Jobs: `GET /v1/indeed/jobs`
     *
     * q is required. country picks the Indeed site (15 countries; US by default). location maps to Indeed's l parameter. One page per search: narrow with location, job_type, remote, or posted. Job types and posted ages come in the site's own language.
     *
     * - GET /v1/indeed/jobs?q=software+engineer&location=United+States
     *
     * Response time: 1–3 s typical, 60 s limit. Page fetch.
     */
    jobs: (params: t.IndeedJobsParams, options?: RequestOptions): Promise<t.IndeedJobsResponse> =>
      this.get("/v1/indeed/jobs", params, options),

    /**
     * Job Details: `GET /v1/indeed/job`
     *
     * job_id is the job key from a search result. paragraphs holds the description; highlights are filled when it has headings for them. posted_at is the day the job was posted, null when Indeed says only "30+ days ago". valid_through is null, and company_logo and direct_apply are null when Indeed does not show them. An expired job returns 404 and is not charged.
     *
     * - GET /v1/indeed/job?job_id=e6489bd83820f079
     *
     * Response time: 1–2 s typical, 50 s limit. Page fetch.
     */
    job: (params: t.IndeedJobParams, options?: RequestOptions): Promise<t.IndeedJobResponse> =>
      this.get("/v1/indeed/job", params, options),

    /**
     * Company Search: `GET /v1/indeed/companies`
     *
     * q is a company name. Each hit carries the company id the Company and Reviews endpoints take.
     *
     * - GET /v1/indeed/companies?q=blue+bottle
     *
     * Response time: 1–2 s typical, 50 s limit. Page fetch.
     */
    companies: (params: t.IndeedCompaniesParams, options?: RequestOptions): Promise<t.IndeedCompaniesResponse> =>
      this.get("/v1/indeed/companies", params, options),

    /**
     * Company Profiles: `GET /v1/indeed/company`
     *
     * company is a company id from Companies, or an indeed.com/cmp/ link such as a job result's company_url.
     *
     * - GET /v1/indeed/company?company=Google
     *
     * Response time: 1–2 s typical, 50 s limit. Page fetch.
     */
    company: (params: t.IndeedCompanyParams, options?: RequestOptions): Promise<t.IndeedCompanyResponse> =>
      this.get("/v1/indeed/company", params, options),

    /**
     * Company Reviews: `GET /v1/indeed/reviews`
     *
     * company is a company id or an indeed.com/cmp/ link. Reviews come from every country, newest first unless sort_by says otherwise.
     *
     * - GET /v1/indeed/reviews?company=Google&sort_by=lowest_rating
     *
     * Response time: 1–2 s typical, 50 s limit. Page fetch.
     */
    reviews: (params: t.IndeedReviewsParams, options?: RequestOptions): Promise<t.IndeedReviewsResponse> =>
      this.get("/v1/indeed/reviews", params, options),
  };

  readonly instagram = {
    /**
     * Posts: `GET /v1/instagram/post`
     *
     * shortcode takes the code in a post's link, such as DeTUk4sDSp-, or the link itself: /p/, /reel/, and /tv/ links all work. A post that is gone, never existed, or is not public returns 404.
     *
     * - GET /v1/instagram/post?shortcode=DeTUk4sDSp-
     *
     * - GET /v1/instagram/post?shortcode=https://www.instagram.com/p/De-T1-ZiKeQ/
     *
     * Response time: 1–4 s typical, 40 s limit. Page fetch.
     */
    post: (params: t.InstagramPostParams, options?: RequestOptions): Promise<t.InstagramPostResponse> =>
      this.get("/v1/instagram/post", params, options),

    /**
     * Profiles: `GET /v1/instagram/profile`
     *
     * username takes a name, @name, or an instagram.com profile link. Follower and following counts are exact; the post count is as Instagram shows it, exact below 10,000 and rounded above (32K). An account that is gone or never existed returns 404.
     *
     * - GET /v1/instagram/profile?username=nasa
     *
     * - GET /v1/instagram/profile?username=@zachking
     *
     * Response time: 1–6 s typical, 40 s limit. Page fetch.
     */
    profile: (params: t.InstagramProfileParams, options?: RequestOptions): Promise<t.InstagramProfileResponse> =>
      this.get("/v1/instagram/profile", params, options),

    /**
     * Hashtag Posts: `GET /v1/instagram/hashtag`
     *
     * hashtag takes a tag, #tag, or an instagram.com hashtag link. The response is the twelve popular reels Instagram shows for the tag, with play counts and authors; pass a shortcode to Post for likes, comments, and the date. Instagram has a public page for most tags but not all: brand names and rarely used tags often have none, and those return 404.
     *
     * - GET /v1/instagram/hashtag?hashtag=coffee
     *
     * - GET /v1/instagram/hashtag?hashtag=%23thirdwavecoffee
     *
     * Response time: 1–5 s typical, 40 s limit. Page fetch.
     */
    hashtag: (params: t.InstagramHashtagParams, options?: RequestOptions): Promise<t.InstagramHashtagResponse> =>
      this.get("/v1/instagram/hashtag", params, options),

    /**
     * Account Posts: `GET /v1/instagram/posts`
     *
     * username takes a name, @name, or an instagram.com profile link. Each post comes back as Post returns it: likes, comment count, caption, date, every photo and video, coauthors, tagged accounts, and its newest comments. Instagram's account page lists no more than the newest twelve posts, pinned posts first, so there is no next page. A post that fails to load is left out. An account that is gone or never existed returns 404; a private account returns its profile and no posts.
     *
     * - GET /v1/instagram/posts?username=nasa
     *
     * - GET /v1/instagram/posts?username=natgeo&newer_than=2026-11-01
     *
     * Response time: 5–18 s typical, 75 s limit. Page fetch: Instagram's profile page lists the posts without their counts, so the profile is fetched and then each post's page, all at once.
     */
    posts: (params: t.InstagramPostsParams, options?: RequestOptions): Promise<t.InstagramPostsResponse> =>
      this.get("/v1/instagram/posts", params, options),

    /**
     * Account Reels: `GET /v1/instagram/reels`
     *
     * username takes a name, @name, or an instagram.com profile link. The response is the twelve newest reels on the account's reels tab, each with its play, like, and comment counts, from one page. The tab carries no captions: pass a shortcode to Post for the caption and comments, or use Account Posts. Instagram's reels tab lists no more than twelve reels, so there is no next page. An account that is gone or never existed returns 404; a private account returns no reels.
     *
     * - GET /v1/instagram/reels?username=nasa
     *
     * - GET /v1/instagram/reels?username=@zachking&newer_than=2026-11-01
     *
     * Response time: 1–4 s typical, 40 s limit. Page fetch.
     */
    reels: (params: t.InstagramReelsParams, options?: RequestOptions): Promise<t.InstagramReelsResponse> =>
      this.get("/v1/instagram/reels", params, options),

    /**
     * Comments: `GET /v1/instagram/comments`
     *
     * One page of about 15 to 25 comments on a post or reel, with each comment's author, likes, and, when Instagram shows it, how many replies it has. A post with no comments returns an empty list. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/instagram/comments?shortcode=DeTUk4sDSp-
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    comments: (params: t.InstagramCommentsParams, options?: RequestOptions): Promise<t.InstagramCommentsResponse> =>
      this.get("/v1/instagram/comments", params, options),

    /**
     * Tagged Posts: `GET /v1/instagram/tagged`
     *
     * One page of about 20 posts in which other accounts tagged this one, newest first: who posted each, its caption, counts, location, and every account tagged. The listing carries no images, so cover is null. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/instagram/tagged?username=nasa
     *
     * Response time: 2–8 s typical, 60 s limit. Page fetch.
     */
    tagged: (params: t.InstagramTaggedParams, options?: RequestOptions): Promise<t.InstagramTaggedResponse> =>
      this.get("/v1/instagram/tagged", params, options),

    /**
     * Reels Search: `GET /v1/instagram/search`
     *
     * One page of about 20 reels matching q, as Instagram's search ranks them: each reel's caption, cover, video file, plays, likes, comments, length, location, and author. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/instagram/search?q=espresso
     *
     * Response time: 6–15 s typical, 60 s limit. Page fetch.
     */
    search: (params: t.InstagramSearchParams, options?: RequestOptions): Promise<t.InstagramSearchResponse> =>
      this.get("/v1/instagram/search", params, options),

    /**
     * Contacts: `GET /v1/instagram/contact`
     *
     * username takes a name, @name, or an instagram.com profile link. contact holds the account's emails (its contact button first, then any in its bio), phone numbers, website, bio links, and whether it is a business account. An account that shows no email or phone returns contact: null, and that request is free. An account that is gone or never existed returns 404.
     *
     * - GET /v1/instagram/contact?username=bluebottle
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    contact: (params: t.InstagramContactParams, options?: RequestOptions): Promise<t.InstagramContactResponse> =>
      this.get("/v1/instagram/contact", params, options),
  };

  readonly linkedin = {
    /**
     * Profiles: `GET /v1/linkedin/profile`
     *
     * One profile: name, headline, about, location, photo, follower and connection counts, and the badges LinkedIn shows, with every role in experience[] (a current role has end_date null), education[], skills, certifications, and languages. Skills, certifications, the badges and profile_id are often empty or null: LinkedIn does not show them on every profile. Dates are as LinkedIn prints them, such as `Feb 2014` or `2000`. A profile that does not exist returns 404 and is not charged.
     *
     * - GET /v1/linkedin/profile?profile=satyanadella
     *
     * - GET /v1/linkedin/profile?profile=https://www.linkedin.com/in/williamhgates/
     *
     * Response time: 1–6 s typical, 60 s limit. Page fetch.
     */
    profile: (params: t.LinkedinProfileParams, options?: RequestOptions): Promise<t.LinkedinProfileResponse> =>
      this.get("/v1/linkedin/profile", params, options),

    /**
     * Companies: `GET /v1/linkedin/company`
     *
     * One company page: name, tagline, description, website, industry, company type, the number of members who list it as their employer and the size band it states, followers, founding year, specialities, every address with the headquarters marked, and logo. verified and funding, from Crunchbase, are often null. company_id is the id Job Search filters by.
     *
     * - GET /v1/linkedin/company?company=stripe
     *
     * - GET /v1/linkedin/company?company=https://www.linkedin.com/company/microsoft/
     *
     * Response time: 1–6 s typical, 60 s limit. Page fetch.
     */
    company: (params: t.LinkedinCompanyParams, options?: RequestOptions): Promise<t.LinkedinCompanyResponse> =>
      this.get("/v1/linkedin/company", params, options),

    /**
     * Job Details: `GET /v1/linkedin/job`
     *
     * One posting: title, full description, the hiring company with its logo and LinkedIn page, location, employment type, seniority, industries, applicants, the day it was posted, and whether it still takes applications. Salary, the employer's own application page, expiry, views, benefits, the hiring team, the company's size and website, and the location split into city, state, and country are usually null.
     *
     * - GET /v1/linkedin/job?job_id=4476882191
     *
     * - GET /v1/linkedin/job?job_id=https://www.linkedin.com/jobs/view/4476882191/
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    job: (params: t.LinkedinJobParams, options?: RequestOptions): Promise<t.LinkedinJobResponse> =>
      this.get("/v1/linkedin/job", params, options),

    /**
     * Job Search: `GET /v1/linkedin/jobs`
     *
     * One page of 10 jobs, as LinkedIn ranks them, with title, company, location, and posting date. Filter by when it was posted, employment type, seniority, remote, hybrid or on-site, and a company's id from Companies. next_cursor, sent back as cursor, opens the next page. Job Details has the full posting.
     *
     * - GET /v1/linkedin/jobs?q=data+engineer&location=United+States
     *
     * - GET /v1/linkedin/jobs?q=nurse&location=Texas&posted=24h&employment_type=full-time
     *
     * - GET /v1/linkedin/jobs?q=engineer&company_id=2135371&workplace=remote
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    jobs: (params: t.LinkedinJobsParams, options?: RequestOptions): Promise<t.LinkedinJobsResponse> =>
      this.get("/v1/linkedin/jobs", params, options),

    /**
     * Post Search: `GET /v1/linkedin/posts`
     *
     * One page of ten posts matching q, newest first, each with its author, text, reaction and comment counts. posted narrows them to the last hour, day, week, month, or year. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/linkedin/posts?q=data+engineering
     *
     * - GET /v1/linkedin/posts?q=hiring+rust&posted=week
     *
     * Response time: 3–18 s typical, 60 s limit. Page fetch.
     */
    posts: (params: t.LinkedinPostsParams, options?: RequestOptions): Promise<t.LinkedinPostsResponse> =>
      this.get("/v1/linkedin/posts", params, options),

    /**
     * Company Posts: `GET /v1/linkedin/company-posts`
     *
     * A company page's posts, newest first, ten a page, with each post's text, date, author, and reaction and comment counts. Reposts name the original author. Pages after the first leave reaction and comment counts null. A company page that does not exist returns 404 and is not charged. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/linkedin/company-posts?company=stripe
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    companyPosts: (params: t.LinkedinCompanyPostsParams, options?: RequestOptions): Promise<t.LinkedinCompanyPostsResponse> =>
      this.get("/v1/linkedin/company-posts", params, options),
  };

  /**
   * Site URLs: `GET /v1/map`
   *
   * Fetches robots.txt, follows sitemap indexes (up to 8 XML sitemaps), reads llms.txt, and extracts links from the starting page—all over plain HTTP with zero browser overhead. Static assets (images, CSS, JS, fonts) are filtered out automatically. Use search to narrow the list to docs, pricing, or product pages before calling /v1/scrape.
   *
   * - GET /v1/map?url=https://clair.im
   *
   * - GET /v1/map?url=stripe.com&search=pricing&max_urls=50
   *
   * - GET /v1/map?url=https://example.com&include_subdomains=true
   *
   * Response time: 1–4 s typical, 30 s limit. Page fetch.
   */
  readonly map = (params: t.MapParams, options?: RequestOptions): Promise<t.MapResponse> =>
    this.get("/v1/map", params, options);

  readonly reddit = {
    /**
     * Search: `GET /v1/reddit/search`
     *
     * One page of posts matching q, searched as you wrote it (Reddit's spelling correction is off): about 7 across all of Reddit, 25 or more within a subreddit. sort and time order and narrow them as Reddit's own search does. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/reddit/search?q=espresso+machine
     *
     * - GET /v1/reddit/search?q=crm&sort=top&time=year
     *
     * - GET /v1/reddit/search?q=grinder&subreddit=espresso
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    search: (params: t.RedditSearchParams, options?: RequestOptions): Promise<t.RedditSearchResponse> =>
      this.get("/v1/reddit/search", params, options),

    /**
     * Subreddit Posts: `GET /v1/reddit/subreddit`
     *
     * One page of about 25 posts from a subreddit, in the order you pick. With sort=top, time sets the window (today by default). A subreddit that does not exist returns 404 and is not charged. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/reddit/subreddit?subreddit=espresso
     *
     * - GET /v1/reddit/subreddit?subreddit=r/programming&sort=top&time=week
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    subreddit: (params: t.RedditSubredditParams, options?: RequestOptions): Promise<t.RedditSubredditResponse> =>
      this.get("/v1/reddit/subreddit", params, options),

    /**
     * Posts: `GET /v1/reddit/post`
     *
     * One post by its id or link, with when it was posted and edited, its score and upvote ratio, its text or the link it points to, its preview image, and whether it is NSFW, locked, or archived. Its comments are the Comments endpoint.
     *
     * - GET /v1/reddit/post?post=z1c9z
     *
     * - GET /v1/reddit/post?post=https://www.reddit.com/r/IAmA/comments/z1c9z/
     *
     * Response time: 1–4 s typical, 60 s limit. Page fetch.
     */
    post: (params: t.RedditPostParams, options?: RequestOptions): Promise<t.RedditPostResponse> =>
      this.get("/v1/reddit/post", params, options),

    /**
     * Comments: `GET /v1/reddit/comments`
     *
     * One page of comments in thread order, as Reddit shows them: 25 on the first page, up to about 100 on each later one, each top-level comment followed by its replies. Replies Reddit folds under "more replies" are left out. parent_id names the comment a reply answers, null for a reply to the post, so the tree can be rebuilt. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/reddit/comments?post=z1c9z
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    comments: (params: t.RedditCommentsParams, options?: RequestOptions): Promise<t.RedditCommentsResponse> =>
      this.get("/v1/reddit/comments", params, options),
  };

  readonly reuters = {
    /**
     * Headlines: `GET /v1/reuters/search`
     *
     * section is a path such as world or business/finance. author is a reuters.com/authors/ slug. Send one, not both. A listing is one page, so there is no page or cursor.
     *
     * - GET /v1/reuters/search
     *
     * - GET /v1/reuters/search?section=business/finance
     *
     * - GET /v1/reuters/search?author=gram-slattery
     *
     * Response time: 1–2 s typical, 50 s limit. Page fetch.
     */
    search: (params: t.ReutersSearchParams = {}, options?: RequestOptions): Promise<t.ReutersSearchResponse> =>
      this.get("/v1/reuters/search", params, options),

    /**
     * Articles: `GET /v1/reuters/article`
     *
     * url must be a reuters.com story link, usually taken from a listing.
     *
     * - GET /v1/reuters/article?url=
     *
     * - Read article.paragraphs, access, tags, and image.
     *
     * Response time: 1–3 s typical, 50 s limit. Page fetch.
     */
    article: (params: t.ReutersArticleParams, options?: RequestOptions): Promise<t.ReutersArticleResponse> =>
      this.get("/v1/reuters/article", params, options),
  };

  /**
   * Web Pages: `GET /v1/scrape`
   *
   * http and https URLs on public hostnames. A direct fetch first, then unblocking networks that get past bot checks, then a browser as the last resort; render=true goes straight to the browser. format=markdown or format=text returns the main content only, with absolute links; every format costs the same. country, session, wait_for, wait_ms and actions say where the page is loaded from, as whom, and what is done on it first; the last three load it in a browser, at the render rate. rendered says whether a browser loaded the page; status is the code the page answered with.
   *
   * - GET /v1/scrape?url=https://news.ycombinator.com/
   *
   * - GET /v1/scrape?url=https://react.dev/&render=true
   *
   * - GET /v1/scrape?url=https://en.wikipedia.org/wiki/Web_scraping&format=markdown
   *
   * - GET /v1/scrape?url=https://www.ikea.com/de/de/&country=de
   *
   * - GET /v1/scrape?url=https://example.com/products&actions=[{"type":"click","selector":"#load-more"},{"type":"wait_for","selector":".product:nth-child(40)"}]
   *
   * - A session is opened by its first call and forgotten 10 minutes after the last page it was served. Send its calls one after another: of two at once, the later to finish leaves its cookies.
   *
   * - When a step cannot be done, the call answers 422 action_failed naming the step, and is not charged.
   *
   * - status is the target page’s own status, so a 404 page comes back as a 200 response with status 404.
   *
   * Response time: 1–5 s typical, 60 s limit. Page fetch.
   */
  readonly scrape = (params: t.ScrapeParams, options?: RequestOptions): Promise<t.ScrapeResponse> =>
    this.get("/v1/scrape", params, options);

  /**
   * Page Screenshot & PDF: `GET /v1/screenshot`
   *
   * Opens the page in headless Chromium with images, stylesheets, and web fonts enabled while blocking third-party ad and analytics trackers. Returns the capture as base64 alongside final_url, HTTP status, title, dimensions, and byte size. When called through Clair's remote MCP server, PNG and JPEG captures are returned directly as MCP image content blocks.
   *
   * - GET /v1/screenshot?url=https://linear.app/
   *
   * - GET /v1/screenshot?url=https://stripe.com/pricing&format=jpeg&full_page=true
   *
   * - GET /v1/screenshot?url=https://clair.im/pricing&format=pdf&dark_mode=true
   *
   * Response time: 3–9 s typical, 45 s limit. Browser render: Headless Chromium renders the page with images, styles, and web fonts before capturing a PNG, JPEG, or PDF.
   */
  readonly screenshot = (params: t.ScreenshotParams, options?: RequestOptions): Promise<t.ScreenshotResponse> =>
    this.get("/v1/screenshot", params, options);

  readonly tiktok = {
    /**
     * Videos: `GET /v1/tiktok/video`
     *
     * video_id takes the post id or a tiktok.com/@user/video/ or /photo/ link. Share links (vm.tiktok.com, tiktok.com/t/) hide the id: open one and pass the address it lands on. Counts are as the post page shows them, which rounds large numbers (35,200 likes). A post that is gone or never existed returns 404.
     *
     * - GET /v1/tiktok/video?video_id=6718335390845095173
     *
     * - GET /v1/tiktok/video?video_id=https://www.tiktok.com/@nasa/photo/7666116075708239117
     *
     * Response time: 1–4 s typical, 40 s limit. Page fetch.
     */
    video: (params: t.TiktokVideoParams, options?: RequestOptions): Promise<t.TiktokVideoResponse> =>
      this.get("/v1/tiktok/video", params, options),

    /**
     * Profiles: `GET /v1/tiktok/profile`
     *
     * username takes a name, @name, or a tiktok.com/@name link. Counts are exact. The account’s posts are the Videos endpoint. An account that is gone, banned, or never existed returns 404.
     *
     * - GET /v1/tiktok/profile?username=nasa
     *
     * - GET /v1/tiktok/profile?username=@duolingo
     *
     * Response time: 1–7 s typical, 40 s limit. Page fetch.
     */
    profile: (params: t.TiktokProfileParams, options?: RequestOptions): Promise<t.TiktokProfileResponse> =>
      this.get("/v1/tiktok/profile", params, options),

    /**
     * Profile Videos: `GET /v1/tiktok/videos`
     *
     * username takes a name, @name, or a tiktok.com/@name link. One request returns the account’s posts, newest first: all of a small account’s, about the 100 most recent of a large one. A pinned post stands at its own date. It takes 10 to 25 seconds, because the posts are read a few at a time; newer_than with a recent date makes it faster. There is no next page. A private account returns its profile and no posts.
     *
     * - GET /v1/tiktok/videos?username=nasa
     *
     * - GET /v1/tiktok/videos?username=https://www.tiktok.com/@duolingo
     *
     * Response time: 10–25 s typical, 60 s limit. Page fetch: TikTok lists an account's posts fifteen at a time, so up to seven pages of them are read one after another.
     */
    videos: (params: t.TiktokVideosParams, options?: RequestOptions): Promise<t.TiktokVideosResponse> =>
      this.get("/v1/tiktok/videos", params, options),

    /**
     * Hashtag Videos: `GET /v1/tiktok/hashtag`
     *
     * hashtag takes a name, #name, or a tiktok.com/tag/ link. One request returns the posts TikTok shows on the hashtag page: about 100 to 120, in TikTok’s own order, which favours popular posts. It takes 5 to 15 seconds. There is no next page. A hashtag nobody has used returns 404.
     *
     * - GET /v1/tiktok/hashtag?hashtag=espresso
     *
     * - GET /v1/tiktok/hashtag?hashtag=%23booktok
     *
     * Response time: 4–15 s typical, 60 s limit. Page fetch: The hashtag's counts are read first, then four pages of its posts at once.
     */
    hashtag: (params: t.TiktokHashtagParams, options?: RequestOptions): Promise<t.TiktokHashtagResponse> =>
      this.get("/v1/tiktok/hashtag", params, options),

    /**
     * Search: `GET /v1/tiktok/search`
     *
     * One page of 20 to 30 videos matching q, by relevance, most liked, or newest. Each video is shaped as a Video result: its description, counts, cover, sound, and author. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/tiktok/search?q=espresso
     *
     * - GET /v1/tiktok/search?q=espresso&sort=date
     *
     * Response time: 1–6 s typical, 60 s limit. Page fetch.
     */
    search: (params: t.TiktokSearchParams, options?: RequestOptions): Promise<t.TiktokSearchResponse> =>
      this.get("/v1/tiktok/search", params, options),

    /**
     * Comments: `GET /v1/tiktok/comments`
     *
     * One page of about 50 comments on a video, with each comment's author, likes, and how many replies it has. A video with no comments returns an empty list. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/tiktok/comments?video_id=6718335390845095173
     *
     * Response time: 1–8 s typical, 60 s limit. Page fetch.
     */
    comments: (params: t.TiktokCommentsParams, options?: RequestOptions): Promise<t.TiktokCommentsResponse> =>
      this.get("/v1/tiktok/comments", params, options),
  };

  readonly trustpilot = {
    /**
     * Reviews: `GET /v1/trustpilot/reviews`
     *
     * Public Trustpilot profile only. Anonymous listings stop at page 10. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/trustpilot/reviews?domain=stripe.com
     *
     * - GET /v1/trustpilot/reviews?domain=stripe.com&stars=1,2&language=all&sort=recency
     *
     * - Anonymous review lists stop at page 10. Pass language=all for every language Trustpilot lists.
     *
     * Response time: 7–30 s typical, 45 s limit. Browser render: Trustpilot blocks plain requests, so a browser opens the first page; the pages after it come in a second or two.
     */
    reviews: (params: t.TrustpilotReviewsParams, options?: RequestOptions): Promise<t.TrustpilotReviewsResponse> =>
      this.get("/v1/trustpilot/reviews", params, options),

    /**
     * Business Search: `GET /v1/trustpilot/search`
     *
     * One Trustpilot search page per call. Search country is echoed and does not filter.
     *
     * - GET /v1/trustpilot/search?q=bank&claimed=true&min_trust_score=4.0
     *
     * Response time: 7–30 s typical, 45 s limit. Browser render: Trustpilot blocks plain requests, so a browser opens the page.
     */
    search: (params: t.TrustpilotSearchParams, options?: RequestOptions): Promise<t.TrustpilotSearchResponse> =>
      this.get("/v1/trustpilot/search", params, options),

    /**
     * Category Rankings: `GET /v1/trustpilot/categories`
     *
     * Category country filters. Trustpilot caps the listing around 10,000 hits.
     *
     * - GET /v1/trustpilot/categories?category=bank&country=GB&claimed=true&sort=latest_review
     *
     * Response time: 7–30 s typical, 45 s limit. Browser render: Trustpilot blocks plain requests, so a browser opens the page.
     */
    categories: (params: t.TrustpilotCategoriesParams, options?: RequestOptions): Promise<t.TrustpilotCategoriesResponse> =>
      this.get("/v1/trustpilot/categories", params, options),
  };

  readonly twitter = {
    /**
     * Search: `GET /v1/twitter/search`
     *
     * One page of about 20 posts matching q. q takes X's own search operators (from:NASA, lang:en, since:2026-01-01, -filter:replies). sort picks latest or top; media keeps photos or videos only. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/twitter/search?q=espresso
     *
     * - GET /v1/twitter/search?q=from:NASA%20moon&sort=top
     *
     * Response time: 2–20 s typical, 60 s limit. Page fetch.
     */
    search: (params: t.TwitterSearchParams, options?: RequestOptions): Promise<t.TwitterSearchResponse> =>
      this.get("/v1/twitter/search", params, options),

    /**
     * Profiles: `GET /v1/twitter/profile`
     *
     * One account by its username or link: its name, bio, location, website, pictures, join date, follower, following, post, and media counts, whether it is verified or private, and its pinned posts.
     *
     * - GET /v1/twitter/profile?username=NASA
     *
     * Response time: 1–3 s typical, 60 s limit. Page fetch.
     */
    profile: (params: t.TwitterProfileParams, options?: RequestOptions): Promise<t.TwitterProfileResponse> =>
      this.get("/v1/twitter/profile", params, options),

    /**
     * Account Posts: `GET /v1/twitter/posts`
     *
     * One page of about 20 of an account's posts, newest first, pinned posts marked. replies=true adds its replies to others, as its Replies tab shows them. A protected account returns an empty list. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/twitter/posts?username=NASA
     *
     * - GET /v1/twitter/posts?username=NASA&replies=true
     *
     * Response time: 1–4 s typical, 60 s limit. Page fetch.
     */
    posts: (params: t.TwitterPostsParams, options?: RequestOptions): Promise<t.TwitterPostsResponse> =>
      this.get("/v1/twitter/posts", params, options),

    /**
     * Posts: `GET /v1/twitter/post`
     *
     * One post by its id or link, with its author, text, language, photos and video files, and every count X shows. Its replies are the Replies endpoint.
     *
     * - GET /v1/twitter/post?post=2129651839171780983
     *
     * - GET /v1/twitter/post?post=https://x.com/NASA/status/2129651839171780983
     *
     * Response time: 1–3 s typical, 60 s limit. Page fetch.
     */
    post: (params: t.TwitterPostParams, options?: RequestOptions): Promise<t.TwitterPostResponse> =>
      this.get("/v1/twitter/post", params, options),

    /**
     * Replies: `GET /v1/twitter/replies`
     *
     * One page of 20 to 40 replies to a post, in the order X shows them, each a post of its own with its author and counts. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/twitter/replies?post=2129651839171780983
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    replies: (params: t.TwitterRepliesParams, options?: RequestOptions): Promise<t.TwitterRepliesResponse> =>
      this.get("/v1/twitter/replies", params, options),

    /**
     * Followers: `GET /v1/twitter/followers`
     *
     * One page of about 70 accounts following this one, most recent followers first, each with its bio, location, and counts. A protected account returns an empty list. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/twitter/followers?username=NASA
     *
     * Response time: 1–6 s typical, 60 s limit. Page fetch.
     */
    followers: (params: t.TwitterFollowersParams, options?: RequestOptions): Promise<t.TwitterFollowersResponse> =>
      this.get("/v1/twitter/followers", params, options),

    /**
     * Following: `GET /v1/twitter/following`
     *
     * One page of about 70 accounts this one follows, most recently followed first, each with its bio, location, and counts. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/twitter/following?username=NASA
     *
     * Response time: 1–6 s typical, 60 s limit. Page fetch.
     */
    following: (params: t.TwitterFollowingParams, options?: RequestOptions): Promise<t.TwitterFollowingResponse> =>
      this.get("/v1/twitter/following", params, options),

    /**
     * Account Search: `GET /v1/twitter/users`
     *
     * One page of about 20 accounts matching q, as X's People search ranks them. Counts are null where X's search does not show them; Profiles has them all. next_cursor, sent back as cursor, opens the next page.
     *
     * - GET /v1/twitter/users?q=nasa
     *
     * Response time: 1–5 s typical, 60 s limit. Page fetch.
     */
    users: (params: t.TwitterUsersParams, options?: RequestOptions): Promise<t.TwitterUsersResponse> =>
      this.get("/v1/twitter/users", params, options),
  };

  readonly youtube = {
    /**
     * Video Search: `GET /v1/youtube/search`
     *
     * One page of YouTube search results, about 20 at a time, with the filters of YouTube’s own filter menu. type picks videos (the default), channels, playlists, or all, which mixes them as YouTube’s own results page does. sort_by orders by relevance or popularity; upload_date and duration narrow the videos. next_cursor, sent back as cursor, opens the next page with the same filters.
     *
     * - GET /v1/youtube/search?q=python+tutorial
     *
     * - GET /v1/youtube/search?q=espresso&type=channel
     *
     * - GET /v1/youtube/search?q=crm+tutorial&upload_date=week&duration=long&sort_by=popularity
     *
     * - YouTube no longer sorts by upload date or rating, so neither is offered. For the newest videos, set upload_date to today or week.
     *
     * Response time: 1–6 s typical, 40 s limit. Page fetch.
     */
    search: (params: t.YoutubeSearchParams, options?: RequestOptions): Promise<t.YoutubeSearchResponse> =>
      this.get("/v1/youtube/search", params, options),

    /**
     * Video Details: `GET /v1/youtube/video`
     *
     * A public video’s title, description, length, views, likes, publish time, category, keywords, and channel with its subscriber count. video_id takes an id or any YouTube link to the video.
     *
     * - GET /v1/youtube/video?video_id=aircAruvnKk
     *
     * Response time: 1–4 s typical, 40 s limit. Page fetch.
     */
    video: (params: t.YoutubeVideoParams, options?: RequestOptions): Promise<t.YoutubeVideoResponse> =>
      this.get("/v1/youtube/video", params, options),

    /**
     * Channel Videos: `GET /v1/youtube/channel`
     *
     * The channel’s name, handle, description, subscribers, and video count, with its videos 30 at a time, newest first. channel takes an @handle, a channel id starting with UC, or a link to the channel. next_cursor opens the next 30 videos; a continued page carries videos only, with channel null.
     *
     * - GET /v1/youtube/channel?channel=@3blue1brown
     *
     * - GET /v1/youtube/channel?channel=UCYO_jab_esuFRV4b17AJtAw
     *
     * Response time: 1–4 s typical, 40 s limit. Page fetch.
     */
    channel: (params: t.YoutubeChannelParams, options?: RequestOptions): Promise<t.YoutubeChannelResponse> =>
      this.get("/v1/youtube/channel", params, options),

    /**
     * Comments: `GET /v1/youtube/comments`
     *
     * Top-level comments on a public video, 20 at a time, by YouTube’s top order or newest first. Each carries its text, likes, reply count, and author. next_cursor opens the next 20. A video with comments turned off returns 404.
     *
     * - GET /v1/youtube/comments?video_id=aircAruvnKk
     *
     * - GET /v1/youtube/comments?video_id=aircAruvnKk&sort_by=newest
     *
     * Response time: 1–15 s typical, 40 s limit. Page fetch.
     */
    comments: (params: t.YoutubeCommentsParams, options?: RequestOptions): Promise<t.YoutubeCommentsResponse> =>
      this.get("/v1/youtube/comments", params, options),

    /**
     * Transcripts: `GET /v1/youtube/transcript`
     *
     * video_id takes an 11-character id or any watch, shorts, embed, live, or youtu.be link. Without language, English is returned when the video has it, else its first uploaded track. A language such as pt matches a regional track such as pt-BR.
     *
     * - GET /v1/youtube/transcript?video_id=jNQXAC9IVRw
     *
     * - GET /v1/youtube/transcript?video_id=https://youtu.be/aircAruvnKk&language=es
     *
     * Response time: 1–10 s typical, 50 s limit. Page fetch.
     */
    transcript: (params: t.YoutubeTranscriptParams, options?: RequestOptions): Promise<t.YoutubeTranscriptResponse> =>
      this.get("/v1/youtube/transcript", params, options),
  };
}
