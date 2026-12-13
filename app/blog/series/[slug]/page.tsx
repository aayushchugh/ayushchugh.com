import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "app/components/copy-button";
import {
	SeriesActions,
	SeriesPartList,
} from "app/components/series-playlist";
import { Container, SectionLabel } from "app/components/ui";
import { formatTotal, getAllSeries, getSeries } from "app/db/series";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";

export function generateStaticParams() {
	return getAllSeries().map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }): Metadata | undefined {
	const s = getSeries(params.slug);
	if (!s) return;
	const title = `${s.title} · A series`;
	const image = "https://cdn.ayushchugh.com/portfolio/og/blogs.png";
	return {
		metadataBase: new URL("https://ayushchugh.com"),
		title,
		description: s.description,
		alternates: { canonical: `/blog/series/${s.slug}` },
		openGraph: {
			title,
			description: s.description,
			url: `https://ayushchugh.com/blog/series/${s.slug}`,
			type: "website",
			images: [{ url: image, width: 1200, height: 630, alt: s.title }],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description: s.description,
			images: [image],
			creator: "@aayushchugh",
			site: "@aayushchugh",
		},
	};
}

export default function SeriesPage({ params }) {
	const s = getSeries(params.slug);
	if (!s) notFound();

	const url = `https://ayushchugh.com/blog/series/${s.slug}`;
	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://ayushchugh.com" },
		{ name: "Blog", url: "https://ayushchugh.com/blog" },
		{ name: s.title, url },
	]);
	const listJsonLd = {
		"@context": "https://schema.org",
		"@type": "ItemList",
		name: s.title,
		description: s.description,
		url,
		numberOfItems: s.parts.length,
		itemListElement: s.parts.map((p) => ({
			"@type": "ListItem",
			position: p.part,
			url: `https://ayushchugh.com/blog/${p.slug}`,
			name: p.title,
		})),
	};

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(listJsonLd) }}
			/>

			<Container
				as="header"
				className="pb-12 pt-[43px] md:pb-14 md:pt-[67px] xl:pt-[93px]"
			>
				<Link
					href="/blog"
					className="font-mono text-label uppercase text-muted transition-colors hover:text-fg"
				>
					← All writing
				</Link>
				<SectionLabel track={false} className="mt-[18px] md:mt-6">
					Series
				</SectionLabel>
				<h1 className="title mt-[18px] text-display text-fg md:mt-6">
					{s.title}
				</h1>
				<p className="mt-[18px] max-w-[820px] text-body text-muted md:mt-6 md:text-title">
					{s.description}
				</p>
				<p className="mt-6 font-mono text-caption uppercase text-muted">
					{s.parts.length} parts · {formatTotal(s.totalMinutes)} ·{" "}
					{s.status === "complete" ? "Complete" : "New parts coming"}
				</p>
				<SeriesActions parts={s.parts} />
			</Container>

			<section className="border-t border-line py-12 md:py-16 xl:py-20">
				<Container>
					<SectionLabel track={false}>
						All parts · {s.parts.length}
					</SectionLabel>
					<SeriesPartList parts={s.parts} />
				</Container>
			</section>

			<section className="no-print border-t border-line bg-surface">
				<Container className="py-12 md:py-16 xl:py-20">
					<SectionLabel track={false}>Follow</SectionLabel>
					<h2 className="mt-4 text-headline text-fg">
						New parts land in the RSS feed.
					</h2>
					<div className="mt-4">
						<CopyButton
							text="https://ayushchugh.com/rss"
							message="RSS link copied"
						>
							Copy RSS link
						</CopyButton>
					</div>
				</Container>
			</section>
		</>
	);
}
