import { type Series, series } from "app/data/series";
import { type BlogPost, getBlogPosts, readingMinutes } from "./blog";

export type SeriesPart = {
	slug: string;
	title: string;
	date: string;
	minutes: number;
	excerpt: string;
	/** 1-based part number. */
	part: number;
};

export type SeriesWithParts = Series & {
	parts: SeriesPart[];
	totalMinutes: number;
};

function toPart(post: BlogPost, index: number): SeriesPart {
	return {
		slug: post.slug,
		title: post.metadata.title,
		date: post.metadata.publishedAt,
		minutes: readingMinutes(post.content),
		excerpt: post.metadata.excerpt ?? post.metadata.summary,
		part: index + 1,
	};
}

/** Every series with its published parts, in reading order. Missing slugs are skipped. */
export function getAllSeries(): SeriesWithParts[] {
	const posts = new Map(getBlogPosts().map((p) => [p.slug, p]));
	return series
		.map((s) => {
			const parts = s.posts
				.map((slug) => posts.get(slug))
				.filter((p): p is BlogPost => Boolean(p))
				.map(toPart);
			return {
				...s,
				parts,
				totalMinutes: parts.reduce((sum, p) => sum + p.minutes, 0),
			};
		})
		.filter((s) => s.parts.length > 0);
}

export function getSeries(slug: string) {
	return getAllSeries().find((s) => s.slug === slug);
}

/** The series a post belongs to, and its position in it. */
export function getSeriesForPost(postSlug: string) {
	for (const s of getAllSeries()) {
		const index = s.parts.findIndex((p) => p.slug === postSlug);
		if (index !== -1) {
			return {
				series: s,
				part: s.parts[index],
				previous: s.parts[index - 1],
				next: s.parts[index + 1],
			};
		}
	}
	return undefined;
}

export function formatTotal(minutes: number) {
	if (minutes < 60) return `${minutes} min`;
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	return m ? `${h} hr ${m} min` : `${h} hr`;
}
