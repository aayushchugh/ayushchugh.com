import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { CustomMDX } from "app/components/mdx";
import ChapterNav from "app/components/chapter-nav";
import CopyButton from "app/components/copy-button";
import { Container, Mono } from "app/components/ui";
import { getHeadings, getSortedBlogPosts, readingMinutes } from "app/db/blog";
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

	// Posts are newest first: "previous" is the older one, "next" the newer one.
	const previous = posts[index + 1];
	const next = posts[index - 1];
	const headings = getHeadings(post.content);
	const url = `https://ayushchugh.com/blog/${post.slug}`;
	const wordCount = post.content.split(/\s+/).length;

	const blogPostingJsonLd = {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: post.metadata.title,
		datePublished: post.metadata.publishedAt,
		dateModified: post.metadata.publishedAt,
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

			<Container as="header" className="pb-12 pt-16 md:pb-14 md:pt-24">
				<Link
					href="/blog"
					className="font-mono text-label uppercase text-muted transition-colors hover:text-fg"
				>
					← All writing
				</Link>
				{(post.metadata.topic || post.metadata.category) && (
					<Mono as="p" className="mt-6 block">
						{post.metadata.topic ?? post.metadata.category}
					</Mono>
				)}
				<h1 className="title mt-5 max-w-[1000px] text-[clamp(2.5rem,1.4rem+4.4vw,5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-fg">
					{post.metadata.title}
				</h1>
				<Mono
					as="p"
					className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-caption"
				>
					<time dateTime={post.metadata.publishedAt}>
						<span className="sr-only">Published on </span>
						{format(new Date(post.metadata.publishedAt), "MMM d, yyyy")}
					</time>
					<span>{readingMinutes(post.content)} min read</span>
					<span>Ayush Chugh</span>
				</Mono>
			</Container>

			<section className="border-t border-line py-14 md:py-16">
				<Container className="grid gap-10 md:grid-cols-[200px_1fr] xl:grid-cols-[296px_1fr] xl:gap-8">
					{headings.length > 1 ? (
						<ChapterNav
							chapters={headings.map((h) => ({ id: h.id, title: h.text }))}
							label="On this page"
							numbered={false}
						/>
					) : (
						<div className="hidden md:block" />
					)}
					<div className="min-w-0 max-w-[720px]">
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
						<article className="prose prose-quoteless prose-neutral max-w-none dark:prose-invert prose-headings:text-fg prose-h2:mt-12 prose-h2:text-[28px] prose-p:leading-relaxed prose-p:text-fg/90">
							<CustomMDX source={post.content} />
						</article>
					</div>
				</Container>
			</section>

			<section className="no-print border-t border-line py-12 md:py-14">
				<Container>
					<div className="flex flex-wrap items-center gap-3">
						<Mono className="mr-3 text-caption">Share</Mono>
						{share.map((s) => (
							<a
								key={s.label}
								href={s.href}
								target="_blank"
								rel="noopener noreferrer"
								className="rounded-full border border-line px-3 py-1.5 font-mono text-caption uppercase text-fg transition-colors hover:border-muted/60"
							>
								{s.label}
							</a>
						))}
						<CopyButton
							plain
							currentUrl
							message="Link copied"
							className="rounded-full border border-line px-3 py-1.5 font-mono text-caption uppercase text-fg transition-colors hover:border-muted/60"
						>
							Copy link
						</CopyButton>
					</div>

					<div className="mt-8 flex items-center gap-4 border-t border-line pt-8">
						<Image
							src="https://cdn.ayushchugh.com/portfolio/profile/profile-photo-400.webp"
							alt=""
							width={44}
							height={44}
							className="size-11 rounded-full object-cover"
						/>
						<div>
							<p className="text-[15px] font-medium text-fg">Ayush Chugh</p>
							<p className="text-[14px] text-muted">{config.headline}</p>
						</div>
					</div>

					<nav
						aria-label="More posts"
						className="mt-8 grid gap-4 md:grid-cols-2"
					>
						{previous ? (
							<Link
								href={`/blog/${previous.slug}`}
								className="group rounded-xl border border-line p-5 transition-colors hover:border-muted"
							>
								<Mono className="text-caption">← Previous</Mono>
								<p className="mt-2 text-[15px] font-medium text-fg">
									{previous.metadata.title}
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
								<Mono className="text-caption">Next →</Mono>
								<p className="mt-2 text-[15px] font-medium text-fg">
									{next.metadata.title}
								</p>
							</Link>
						)}
					</nav>
				</Container>
			</section>
		</>
	);
}
