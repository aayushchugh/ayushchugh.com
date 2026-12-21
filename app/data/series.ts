/**
 * Article series (playlists). The order of `posts` is the order readers see,
 * and part numbers follow it. A post can belong to one series.
 * Rename a series by changing `title` (and `slug` if the URL should change).
 */
export type Series = {
	slug: string;
	title: string;
	description: string;
	/** Complete: no more parts planned. Ongoing: new parts are coming. */
	status: "complete" | "ongoing";
	/** Post slugs (MDX file names in /content), in reading order. */
	posts: string[];
};

export const series: Series[] = [
	{
		slug: "engineering-thinking",
		title: "Engineering Thinking",
		description:
			"A first-principles series on how real systems behave: the network, servers, databases, scaling and failure. Not tools or frameworks, but how to think about them.",
		status: "complete",
		posts: [
			"you-don't-need-more-tutorials-you-need-engineering-skills",
			"what-is-a-system-and-how-engineers-think-about-systems",
			"client-server-architecture-how-the-web-actually-works",
			"dns-how-the-internet-finds-servers",
			"inside-an-http-request-url-method-headers-and-status-codes",
			"how-one-server-handles-thousands-of-users-at-once",
			"how-databases-store-and-find-data",
			"what-scaling-really-means",
			"why-systems-fail-and-how-to-design-for-it",
		],
	},
	{
		slug: "how-marketplaces-handle-money",
		title: "How Marketplaces Handle Money",
		description:
			"How money moves when one app takes payments for someone else: merchant of record, charges and payouts, fees, taxes, refunds, chargebacks and reconciliation, with Stripe as the main example and notes on Razorpay and Cashfree.",
		status: "complete",
		posts: [
			"how-marketplaces-handle-money-buyers-sellers-and-the-platform-in-between",
			"how-marketplaces-handle-money-who-the-buyer-is-really-paying",
			"how-marketplaces-handle-money-charging-buyers-and-paying-sellers",
			"how-marketplaces-handle-money-fees-in-code-without-losing-cents",
			"how-marketplaces-handle-money-how-taxes-work",
			"how-marketplaces-handle-money-refunds-are-new-records-not-edits",
			"how-marketplaces-handle-money-chargebacks-and-who-pays-for-them",
			"how-marketplaces-handle-money-checking-your-records-against-the-processor",
			"how-marketplaces-handle-money-what-we-learned-and-what-comes-next",
		],
	},
];
