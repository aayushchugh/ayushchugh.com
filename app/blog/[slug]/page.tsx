import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { CustomMDX } from "app/components/mdx";
import ChapterNav from "app/components/chapter-nav";
import CopyButton from "app/components/copy-button";
import SeriesPanel from "app/components/series-panel";
import SeriesReadTracker from "app/components/series-read-tracker";
import { Container, Mono } from "app/components/ui";
import { getHeadings, getSortedBlogPosts, readingMinutes } from "app/db/blog";
import { getSeriesForPost } from "app/db/series";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import { config } from "app/config/config";

export function generateStaticParams() {
	return getSortedBlogPosts().map((post) => ({
		slug: post.slug,
	}));
}

export async function generateMetadata({
	params,
}): Promise<Metadata | undefined> {
	let post = getSortedBlogPosts().find((post) => post.slug === params.slug);
	if (!post) {
		return;
	}

	let {
		title,
		publishedAt: publishedTime,
		updatedAt: modifiedTime = publishedTime,
		summary: description,
	} = post.metadata;
	let ogImage = post.metadata.ogImage
		? post.metadata.ogImage
		: "https://cdn.ayushchugh.com/portfolio/og/blogs.png";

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
			modifiedTime,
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
	const posts = getSortedBlogPosts();
	const index = posts.findIndex((p) => p.slug === params.slug);
	const post = posts[index];

	if (!post) {
		notFound();
	}

	// In a series, previous / next follow the series order. Otherwise posts are
	// newest first: "previous" is the older one, "next" the newer one.
	const inSeries = getSeriesForPost(post.slug);
	const previous = inSeries
		? inSeries.previous && { slug: inSeries.previous.slug, title: inSeries.previous.title }
		: posts[index + 1] && { slug: posts[index + 1].slug, title: posts[index + 1].metadata.title };
	const next = inSeries
		? inSeries.next && { slug: inSeries.next.slug, title: inSeries.next.title }
		: posts[index - 1] && { slug: posts[index - 1].slug, title: posts[index - 1].metadata.title };
	const previousLabel = inSeries
		? `← Part ${inSeries.part.part - 1} · ${inSeries.series.title}`
		: "← Previous";
	const nextLabel = inSeries
		? `Part ${inSeries.part.part + 1} · ${inSeries.series.title} →`
		: "Next →";
	const headings = getHeadings(post.content);
	const url = `https://ayushchugh.com/blog/${post.slug}`;
	const wordCount = post.content.split(/\s+/).length;

	const blogPostingJsonLd = {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: post.metadata.title,
		datePublished: post.metadata.publishedAt,
		dateModified: post.metadata.updatedAt ?? post.metadata.publishedAt,
		description: post.metadata.summary,
		image: post.metadata.ogImage || post.metadata.coverImage,
		url,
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
			"@id": url,
		},
	};

	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://ayushchugh.com" },
		{ name: "Blog", url: "https://ayushchugh.com/blog" },
		{ name: post.metadata.title, url },
	]);

	const share = [
		{
			label: "X",
			href: `https://x.com/intent/post?text=${encodeURIComponent(post.metadata.title)}&url=${encodeURIComponent(url)}&via=aayushchugh`,
		},
		{
			label: "LinkedIn",
			href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
		},
	];

	return (
		<>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
			/>
			<script
				type="application/ld+json"
				suppressHydrationWarning
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
			/>

			<Container as="header" className="pb-12 pt-[43px] md:pb-14 md:pt-[67px] xl:pt-[93px]">
				<Link
					href="/blog"
					className="font-mono text-label uppercase text-muted transition-colors hover:text-fg"
				>
					← All writing
				</Link>
				{(post.metadata.topic || post.metadata.category) && (
					<Mono as="p" className="mt-[18px] block md:mt-6">
						{post.metadata.topic ?? post.metadata.category}
					</Mono>
				)}
				<h1 className="title mt-[18px] max-w-[1000px] text-display text-fg md:mt-6">
					{post.metadata.title}
				</h1>
				<Mono
					as="p"
					className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-label"
				>
					<time dateTime={post.metadata.publishedAt}>
						<span className="sr-only">Published on </span>
						{format(new Date(post.metadata.publishedAt), "MMM d, yyyy")}
					</time>
					<span>{readingMinutes(post.content)} min read</span>
					<span>Ayush Chugh</span>
				</Mono>
			</Container>

			<section className="border-t border-line pb-[78px] pt-14 md:pb-[86px] md:pt-16">
				<Container className="grid gap-10 lg:grid-cols-[200px_1fr] lg:gap-14 xl:grid-cols-[280px_1fr] xl:gap-20">
					{headings.length > 1 ? (
						<ChapterNav
							chapters={headings.map((h) => ({ id: h.id, title: h.text }))}
							label="On this page"
							numbered={false}
						/>
					) : (
						<div className="hidden lg:block" />
					)}
					<div className="min-w-0 max-w-[720px]">
						{inSeries && (
							<SeriesPanel
								seriesSlug={inSeries.series.slug}
								title={inSeries.series.title}
								parts={inSeries.series.parts.map(
									({ slug, title, minutes, part }) => ({
										slug,
										title,
										minutes,
										part,
									}),
								)}
								total={inSeries.series.plannedParts}
								current={post.slug}
							/>
						)}
						{post.metadata.coverImage && (
							<div className="mb-10 overflow-hidden rounded-2xl border border-line">
								<Image
									src={post.metadata.coverImage}
									alt={post.metadata.title}
									width={1200}
									height={630}
									className="w-full"
								/>
							</div>
						)}
						<article className="prose prose-quoteless prose-neutral max-w-none dark:prose-invert prose-headings:text-fg post-body">
							<CustomMDX source={post.content} />
						</article>
						{inSeries && <SeriesReadTracker slug={post.slug} />}
					</div>
				</Container>
			</section>

			<section className="no-print border-t border-line py-12 md:py-14">
				<Container>
					<div className="flex flex-wrap items-center gap-3">
						<Mono className="mr-3 text-label">Share</Mono>
						{share.map((s) => (
							<a
								key={s.label}
								href={s.href}
								target="_blank"
								rel="noopener noreferrer"
								className="rounded-full border border-line px-3 py-1.5 font-mono text-label uppercase text-fg transition-colors hover:border-muted/60"
							>
								{s.label}
							</a>
						))}
						<CopyButton
							plain
							currentUrl
							message="Link copied"
							className="rounded-full border border-line px-3 py-1.5 font-mono text-label uppercase text-fg transition-colors hover:border-muted/60"
						>
							Copy link
						</CopyButton>
					</div>

					<div className="mt-8 flex items-center gap-4 border-t border-line pt-8">
						<Image
							src="https://cdn.ayushchugh.com/portfolio/profile/profile-photo-400.webp"
							alt=""
							width={48}
							height={48}
							className="size-12 rounded-full object-cover"
						/>
						<div>
							<p className="text-[15px] font-medium text-fg">Ayush Chugh</p>
							<p className="text-[15px] text-muted">{config.headline}</p>
						</div>
					</div>

					<nav
						aria-label="More posts"
						className="mt-5 grid gap-4 md:grid-cols-2"
					>
						{previous ? (
							<Link
								href={`/blog/${previous.slug}`}
								className="group rounded-xl border border-line p-5 transition-colors hover:border-muted"
							>
								<Mono className="text-label">{previousLabel}</Mono>
								<p className="mt-2 text-[15px] font-medium text-fg">
									{previous.title}
								</p>
							</Link>
						) : (
							<span />
						)}
						{next && (
							<Link
								href={`/blog/${next.slug}`}
								className="group rounded-xl border border-line p-5 text-right transition-colors hover:border-muted"
							>
								<Mono className="text-label">{nextLabel}</Mono>
								<p className="mt-2 text-[15px] font-medium text-fg">
									{next.title}
								</p>
							</Link>
						)}
					</nav>
				</Container>
			</section>
		</>
	);
}
