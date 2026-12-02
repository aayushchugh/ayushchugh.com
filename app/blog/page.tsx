import { getBlogPosts } from "app/db/blog";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import type { Metadata } from "next";
import Link from "next/link";
import { format } from "date-fns";
import calculateEstimateReadingTime from "../utils/calculateEstimateReadingTime";
import RelativeTime from "../components/relative-time";
import Separator from "../components/separator";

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
			<h1 className="text-3xl font-semibold mb-8 tracking-tight text-neutral-900 dark:text-neutral-100">
				Writing
			</h1>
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
					<div key={post.slug} className="mb-8">
						<Link
							href={`/blog/${post.slug}`}
							className="block underline-offset-4 decoration-accent hover:underline"
						>
							<h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
								{post.metadata.title}
							</h3>
						</Link>
						<p className="text-neutral-600 dark:text-neutral-400 text-base leading-relaxed mt-1 mb-2">
							{post.metadata.summary}
						</p>
						<div className="flex items-center font-mono text-xs text-neutral-500 dark:text-neutral-400">
							<span>
								{format(new Date(post.metadata.publishedAt), "MMMM d, yyyy")} (
								<RelativeTime dateString={post.metadata.publishedAt} />
								)
							</span>
							<span className="mx-2">•</span>
							<span>{calculateEstimateReadingTime(post.content)} read</span>
						</div>
						<Separator />
					</div>
				))}

			<p className="mt-6 text-neutral-600 dark:text-neutral-400">
				I try to write from time to time about topics that have helped me grow.
			</p>
		</section>
	);
}
