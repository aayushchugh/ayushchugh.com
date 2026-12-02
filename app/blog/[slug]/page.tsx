import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CustomMDX } from "app/components/mdx";
import RelativeTime from "app/components/relative-time";
import { getBlogPosts } from "app/db/blog";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import { format } from "date-fns";
import Image from "next/image";
import calculateEstimateReadingTime from "app/utils/calculateEstimateReadingTime";

export function generateStaticParams() {
	return getBlogPosts().map(post => ({
		slug: post.slug,
	}));
}

export async function generateMetadata({
	params,
}): Promise<Metadata | undefined> {
	let post = getBlogPosts().find(post => post.slug === params.slug);
	if (!post) {
		return;
	}

	let {
		title,
		publishedAt: publishedTime,
		summary: description,
	} = post.metadata;
	let ogImage = post.metadata.ogImage
		? post.metadata.ogImage
		: "https://cdn.ayushchugh.com/open-graph/v2/blogs.png";

	return {
		metadataBase: new URL("https://ayushchugh.com"),
		title,
		description,
		alternates: {
			canonical: `/blog/${post.slug}`,
		},
		openGraph: {
			title,
			description,
			type: "article",
			publishedTime,
			url: `https://ayushchugh.com/blog/${post.slug}`,
			images: [
				{
					url: ogImage,
					width: 1200,
					height: 630,
					alt: title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [ogImage],
			creator: "@aayushchugh",
			site: "@aayushchugh",
		},
	};
}

export default function Blog({ params }) {
	let post = getBlogPosts().find(post => post.slug === params.slug);

	if (!post) {
		notFound();
	}

	const wordCount = post.content.split(/\s+/).length;

	const blogPostingJsonLd = {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: post.metadata.title,
		datePublished: post.metadata.publishedAt,
		dateModified: post.metadata.publishedAt,
		description: post.metadata.summary,
		image: post.metadata.ogImage || post.metadata.coverImage,
		url: `https://ayushchugh.com/blog/${post.slug}`,
		wordCount,
		author: {
			"@type": "Person",
			name: "Ayush Chugh",
			url: "https://ayushchugh.com",
		},
		publisher: {
			"@type": "Person",
			name: "Ayush Chugh",
			url: "https://ayushchugh.com",
		},
		mainEntityOfPage: {
			"@type": "WebPage",
			"@id": `https://ayushchugh.com/blog/${post.slug}`,
		},
	};

	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://ayushchugh.com" },
		{ name: "Blog", url: "https://ayushchugh.com/blog" },
		{
			name: post.metadata.title,
			url: `https://ayushchugh.com/blog/${post.slug}`,
		},
	]);

	return (
		<section>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(blogPostingJsonLd),
				}}
			/>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(breadcrumbJsonLd),
				}}
			/>
			<header className="relative isolate mb-8 pt-10">
				<div
					aria-hidden="true"
					className="title-dots pointer-events-none absolute -top-6 -right-4 -z-10 h-44 w-3/4"
				/>
				<Link
					href="/blog"
					className="font-mono text-xs uppercase tracking-[0.08em] text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
				>
					← Writing
				</Link>
				<h1 className="title mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
					{post.metadata.title}
				</h1>
				<p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
					<span className="sr-only">Published on </span>
					{format(new Date(post.metadata.publishedAt), "MMM d, yyyy")} · <RelativeTime dateString={post.metadata.publishedAt} /> · {calculateEstimateReadingTime(post.content)} read
				</p>
			</header>
			{post.metadata.coverImage && (
				<div className="mb-10 overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
					<Image
						src={post.metadata.coverImage}
						alt={post.metadata.title}
						width={1200}
						height={630}
						className="w-full"
					/>
				</div>
			)}
			<article className="prose prose-quoteless prose-neutral dark:prose-invert max-w-2xl prose-p:leading-relaxed prose-headings:tracking-tight prose-h2:mt-12">
				<CustomMDX source={post.content} />
			</article>
		</section>
	);
}
