import { getBlogPosts } from "app/db/blog";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import type { Metadata } from "next";
import Link from "next/link";
import { format } from "date-fns";
import calculateEstimateReadingTime from "../utils/calculateEstimateReadingTime";
import PageHeader from "../components/page-header";

export const metadata: Metadata = {
	metadataBase: new URL("https://ayushchugh.com"),
	title: "Blog",
	description:
		"Read Ayush Chugh's blog on web development, React, Next.js, TypeScript, Node.js, and software engineering best practices.",
	keywords: [
		"Ayush Chugh Blog",
		"Web Development Blog",
		"Programming Blog",
		"Tech Blog",
		"JavaScript",
		"React",
		"Next.js",
		"TypeScript",
		"Node.js",
		"Software Engineering",
		"Software Engineer Blog",
	],
	alternates: {
		canonical: "/blog",
	},
	openGraph: {
		title: "Blog · Ayush Chugh",
		description:
			"Read articles on web development, React, Next.js, TypeScript, Node.js, and software engineering best practices by Ayush Chugh.",
		url: "https://ayushchugh.com/blog",
		siteName: "Ayush Chugh's Portfolio",
		images: [
			{
				url: "https://cdn.ayushchugh.com/open-graph/v2/blogs.png",
				width: 1200,
				height: 630,
				alt: "Ayush Chugh's Web Development Blog",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Blog · Ayush Chugh",
		description:
			"Read articles on web development, React, Next.js, TypeScript, Node.js, and software engineering best practices by Ayush Chugh.",
		images: ["https://cdn.ayushchugh.com/open-graph/v2/blogs.png"],
		creator: "@aayushchugh",
		site: "@aayushchugh",
	},
};

export default function BlogPage() {
	const blogs = getBlogPosts();

	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://ayushchugh.com" },
		{ name: "Blog", url: "https://ayushchugh.com/blog" },
	]);

	return (
		<section>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(breadcrumbJsonLd),
				}}
			/>
			<PageHeader title="Writing">
				What I build, what breaks and what I learn. I try to write from time
				to time about topics that have helped me grow.
			</PageHeader>
			<div className="space-y-3">
			{blogs
				.sort((a, b) => {
					if (
						new Date(a.metadata.publishedAt) > new Date(b.metadata.publishedAt)
					) {
						return -1;
					}
					return 1;
				})
				.map(post => (
					<Link
						key={post.slug}
						href={`/blog/${post.slug}`}
						className="group block rounded-2xl border border-neutral-200 bg-neutral-50 p-6 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
					>
						<div className="flex items-center font-mono text-xs text-neutral-500 dark:text-neutral-400">
							<time dateTime={post.metadata.publishedAt}>
								{format(new Date(post.metadata.publishedAt), "MMM d, yyyy")}
							</time>
							<span className="mx-2" aria-hidden="true">·</span>
							<span>{calculateEstimateReadingTime(post.content)} read</span>
						</div>
						<h2 className="mt-2 text-lg font-medium tracking-[-0.01em] text-neutral-900 underline-offset-4 decoration-accent group-hover:underline dark:text-neutral-100">
							{post.metadata.title}
						</h2>
						<p className="mt-1 text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
							{post.metadata.summary}
						</p>
					</Link>
				))}
			</div>
		</section>
	);
}
