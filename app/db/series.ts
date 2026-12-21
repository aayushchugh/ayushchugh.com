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
	/** Parts listed in the series data, published or not. */
	plannedParts: number;
	/** True only when the series is marked complete and every listed part is published. */
	isComplete: boolean;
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

/**
 * Every series with its published parts, in reading order. Missing slugs are skipped.
 * Series are listed newest first, by their latest published part.
 */
export function getAllSeries(): SeriesWithParts[] {
	const posts = new Map(getBlogPosts().map((p) => [p.slug, p]));
	return series
		.map((s) => {
			const parts = s.posts
				.map((slug) => posts.get(slug))
				.filter((p): p is BlogPost => Boolean(p))
				.map(toPart);
			const plannedParts = s.posts.length;
			return {
				...s,
				parts,
				totalMinutes: parts.reduce((sum, p) => sum + p.minutes, 0),
				plannedParts,
				isComplete: s.status === "complete" && parts.length === plannedParts,
			};
		})
		.filter((s) => s.parts.length > 0)
		.sort((a, b) => latestDate(b) - latestDate(a));
}

/** Time of a series' newest published part, so the latest series lists first. */
function latestDate(s: { parts: SeriesPart[] }) {
	return Math.max(...s.parts.map((p) => new Date(p.date).getTime()));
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

function plural(n: number, word: string) {
	return `${n} ${word}${n === 1 ? "" : "s"}`;
}

/** "9 parts" once a series is fully out, "1 of 9 parts" while parts are still coming. */
export function partsLabel(s: Pick<SeriesWithParts, "parts" | "plannedParts" | "isComplete">) {
	if (s.isComplete || s.parts.length >= s.plannedParts) {
		return plural(s.parts.length, "part");
	}
	return `${s.parts.length} of ${plural(s.plannedParts, "part")}`;
}
