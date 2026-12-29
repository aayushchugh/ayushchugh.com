"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import PostRow from "./post-row";
import { Container, SectionLabel, cx } from "./ui";

type Item = {
	slug: string;
	title: string;
	date: string;
	minutes: number;
	excerpt: string;
	category: string;
	series?: string;
};

const FILTERS = ["All", "Engineering", "Leadership", "Tools"];
const PAGE = 4;

/** Filter chips, the featured slot (children) and the year-grouped list with "Show older posts". */
export default function BlogList({
	posts,
	latestSlug,
	children,
}: {
	posts: Item[];
	latestSlug?: string;
	children?: ReactNode;
}) {
	const [filter, setFilter] = useState("All");
	const [limit, setLimit] = useState(PAGE);

	const filtered =
		filter === "All"
			? posts.filter((p) => p.slug !== latestSlug)
			: posts.filter((p) => p.category === filter);
	// Every post stays in the HTML so crawlers can follow it; rows past the
	// limit are only hidden.
	const visible = new Set(filtered.slice(0, limit).map((p) => p.slug));
	const years = Array.from(
		new Set(filtered.map((p) => new Date(p.date).getFullYear())),
	);
	const yearPosts = (year: number) =>
		filtered.filter((p) => new Date(p.date).getFullYear() === year);

	return (
		<>
			<Container className="pb-8 pt-[26px] md:pt-8">
				<div
					role="group"
					aria-label="Filter posts"
					className="flex flex-wrap gap-2"
				>
					{FILTERS.map((f) => (
						<button
							key={f}
							type="button"
							aria-pressed={filter === f}
							onClick={() => {
								setFilter(f);
								setLimit(PAGE);
							}}
							className={cx(
								"rounded-full border px-3.5 py-[7px] font-mono text-label uppercase transition-colors duration-150",
								filter === f
									? "border-fg bg-fg text-bg"
									: "border-line text-fg hover:border-muted/60",
							)}
						>
							{f}
						</button>
					))}
					<a
						href="/rss"
						className="rounded-full border border-line px-3.5 py-[7px] font-mono text-label uppercase text-muted transition-colors hover:text-fg"
					>
						RSS ↗
					</a>
				</div>
			</Container>

			{filter === "All" && children}

			<section className="border-t border-line py-12 md:py-16 xl:py-20">
				<Container>
					<SectionLabel track={false}>
						{filter === "All" ? "All posts" : filter} ·{" "}
						{filter === "All" ? posts.length : filtered.length}
					</SectionLabel>
					{years.map((year) => (
						<div
							key={year}
							className={cx(
								"mt-6",
								!yearPosts(year).some((p) => visible.has(p.slug)) && "hidden",
							)}
						>
							<p className="pb-3 font-mono text-label text-fg">{year}</p>
							<ul className="border-t border-line">
								{yearPosts(year).map((p) => (
									<PostRow
										key={p.slug}
										className={visible.has(p.slug) ? undefined : "hidden"}
										slug={p.slug}
										title={p.title}
										date={p.date}
										meta={`${p.minutes} min`}
										excerpt={p.excerpt}
										tag={p.series}
									/>
								))}
							</ul>
						</div>
					))}
					{filtered.length > limit && (
						<div className="mt-8 flex justify-center">
							<button
								type="button"
								onClick={() => setLimit((l) => l + PAGE)}
								className="rounded-full border border-line px-5 py-3 text-[15px] font-medium leading-5 text-fg transition-colors hover:border-muted/60"
							>
								Show older posts
							</button>
						</div>
					)}
				</Container>
			</section>
		</>
	);
}
