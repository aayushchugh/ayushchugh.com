import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import BlogList from "../components/blog-list";
import CopyButton from "../components/copy-button";
import DotField from "../components/dot-field";
import SeriesSection from "../components/series-card";
import { Container, Mono, PageIntro, SectionLabel, cx } from "../components/ui";
import { getSortedBlogPosts, readingMinutes } from "../db/blog";
import { getAllSeries, getSeriesForPost } from "../db/series";
import { generateBreadcrumbJsonLd } from "../utils/jsonLd";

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
				url: "https://cdn.ayushchugh.com/portfolio/og/blogs.png",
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
		images: ["https://cdn.ayushchugh.com/portfolio/og/blogs.png"],
		creator: "@aayushchugh",
		site: "@aayushchugh",
	},
};

function seriesTag(slug: string) {
	const found = getSeriesForPost(slug);
	return found
		? `Part ${found.part.part} of ${found.series.plannedParts} · ${found.series.title}`
		: undefined;
}

export default function BlogPage() {
	const posts = getSortedBlogPosts();
	const latest = posts[0];
	const allSeries = getAllSeries();

	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://ayushchugh.com" },
		{ name: "Blog", url: "https://ayushchugh.com/blog" },
	]);

	const items = posts.map((p) => ({
		slug: p.slug,
		title: p.metadata.title,
		date: p.metadata.publishedAt,
		minutes: readingMinutes(p.content),
		excerpt: p.metadata.excerpt ?? p.metadata.summary,
		category: p.metadata.category ?? "Engineering",
		series: seriesTag(p.slug),
	}));

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
			/>
			<PageIntro label="Writing" title="Writing" bottom="pb-0">
				<p className="text-body text-muted md:text-title">
					What I build, what breaks and what I learn. I try to write from time
					to time.
				</p>
			</PageIntro>

			<BlogList posts={items} latestSlug={latest?.slug}>
				{latest && (
					<section className="border-t border-line py-12 md:py-16 xl:py-20">
						<Container>
							<SectionLabel track={false}>Latest</SectionLabel>
							<Link
								href={`/blog/${latest.slug}`}
								className="group relative isolate mt-6 grid gap-6 overflow-hidden rounded-lg border border-line bg-surface p-5 transition-colors duration-150 hover:border-muted md:p-8 xl:mt-8 xl:grid-cols-[520px_1fr] xl:items-center xl:gap-12"
							>
								<div
									aria-hidden="true"
									className={cx(
										"relative overflow-hidden",
										latest.metadata.coverImage
											? "aspect-[40/21] rounded-md border border-line bg-bg"
											: "h-[180px] md:h-[280px] xl:h-[300px]",
									)}
								>
									{latest.metadata.coverImage ? (
										<Image
											src={latest.metadata.coverImage}
											alt=""
											fill
											priority
											sizes="(min-width: 1280px) 520px, (min-width: 768px) 640px, 100vw"
											className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
										/>
									) : (
										<DotField className="[mask-image:linear-gradient(to_right,#000,transparent)]" />
									)}
								</div>
								<div className="flex flex-col items-start gap-3.5">
									<Mono as="p" className="text-label">
										{format(
											new Date(latest.metadata.publishedAt),
											"MMM d, yyyy",
										)}{" "}
										· {readingMinutes(latest.content)} min read
									</Mono>
									<h2 className="text-headline text-fg">
										{latest.metadata.title}
									</h2>
									<p className="text-body-sm text-muted md:text-body">
										{latest.metadata.excerpt ?? latest.metadata.summary}
									</p>
									<span className="mt-3 inline-flex rounded-full border border-line bg-bg px-5 py-3 text-[15px] font-medium leading-5 text-fg transition-colors group-hover:border-muted/60">
										Read post
									</span>
								</div>
							</Link>
						</Container>
					</section>
				)}
				<SeriesSection series={allSeries} />
			</BlogList>

			<section className="no-print border-t border-line bg-surface">
				<Container className="py-12 md:py-16 xl:py-20">
					<SectionLabel track={false}>Follow</SectionLabel>
					<h2 className="mt-4 text-headline text-fg">
						Follow new posts with RSS.
					</h2>
					<div className="mt-4">
						<CopyButton text="https://ayushchugh.com/rss" message="RSS link copied">
							Copy RSS link
						</CopyButton>
					</div>
				</Container>
			</section>
		</>
	);
}
