import { getBlogPosts } from "./db/blog";
import { getAllSeries } from "./db/series";
import { projects } from "./data/projects";
import { experience } from "./data/resume";

export default async function sitemap() {
	const baseUrl = "https://ayushchugh.com";

	const blogs = getBlogPosts();
	const latestBlogDate = blogs.length
		? new Date(
				Math.max(
					...blogs.map((p) => new Date(
						p.metadata.updatedAt ?? p.metadata.publishedAt,
					).getTime()),
				),
			).toISOString()
		: "2025-01-01T00:00:00.000Z";

	const routes = [
		{
			url: baseUrl,
			lastModified: latestBlogDate,
			changeFrequency: "weekly" as const,
			priority: 1.0,
		},
		{
			url: `${baseUrl}/blog`,
			lastModified: latestBlogDate,
			changeFrequency: "weekly" as const,
			priority: 0.9,
		},
		{
			url: `${baseUrl}/story`,
			lastModified: "2026-12-05T00:00:00.000Z",
			changeFrequency: "monthly" as const,
			priority: 0.8,
		},
		{
			url: `${baseUrl}/projects`,
			lastModified: "2026-12-05T00:00:00.000Z",
			changeFrequency: "monthly" as const,
			priority: 0.8,
		},
		{
			url: `${baseUrl}/resume`,
			lastModified: "2026-12-13T00:00:00.000Z",
			changeFrequency: "monthly" as const,
			priority: 0.8,
		},
		{
			url: `${baseUrl}/contact`,
			lastModified: "2026-12-05T00:00:00.000Z",
			changeFrequency: "yearly" as const,
			priority: 0.5,
		},
		{
			url: `${baseUrl}/community`,
			lastModified: "2026-12-05T00:00:00.000Z",
			changeFrequency: "monthly" as const,
			priority: 0.6,
		},
	];

	const blogEntries = blogs.map((post) => ({
		url: `${baseUrl}/blog/${post.slug}`,
		lastModified: new Date(
			post.metadata.updatedAt ?? post.metadata.publishedAt,
		).toISOString(),
		changeFrequency: "yearly" as const,
		priority: 0.7,
	}));

	const seriesEntries = getAllSeries().map((s) => ({
		url: `${baseUrl}/blog/series/${s.slug}`,
		lastModified: new Date(s.parts[s.parts.length - 1].date).toISOString(),
		changeFrequency: "monthly" as const,
		priority: 0.8,
	}));

	const projectEntries = projects.map((p) => ({
		url: `${baseUrl}/projects/${p.slug}`,
		lastModified: "2026-12-05T00:00:00.000Z",
		changeFrequency: "yearly" as const,
		priority: 0.7,
	}));

	const experienceEntries = experience.map((e) => ({
		url: `${baseUrl}/resume/${e.slug}`,
		lastModified: "2026-12-13T00:00:00.000Z",
		changeFrequency: "yearly" as const,
		priority: 0.6,
	}));

	return [...routes, ...projectEntries, ...experienceEntries, ...seriesEntries, ...blogEntries];
}
