"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import PostRow from "./post-row";
import { Container, SectionLabel, cx } from "./ui";

type Item = {
	slug: string;
	title: string;
	date: string;
	minutes: number;
	excerpt: string;
	category: string;
};

const FILTERS = ["All", "Engineering", "Leadership", "Tools"];
const PAGE = 8;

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
	const [page, setPage] = useState(PAGE);

	// Phones get a shorter first page, as in the mobile design.
	useEffect(() => {
		if (window.matchMedia("(max-width: 767px)").matches) {
			setPage(4);
			setLimit(4);
		}
	}, []);

	const filtered =
		filter === "All"
			? posts.filter((p) => p.slug !== latestSlug)
			: posts.filter((p) => p.category === filter);
	const shown = filtered.slice(0, limit);
	const years = Array.from(
		new Set(shown.map((p) => new Date(p.date).getFullYear())),
	);

	return (
		<>
			<Container className="pb-12 pt-6 md:pb-14">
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
								setLimit(page);
							}}
							className={cx(
								"rounded-full border px-3 py-1.5 font-mono text-caption uppercase transition-colors duration-150",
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
						className="rounded-full border border-line px-3 py-1.5 font-mono text-caption uppercase text-muted transition-colors hover:text-fg"
					>
						RSS ↗
					</a>
				</div>
			</Container>

			{filter === "All" && children}

			<section className="border-t border-line py-14 md:py-16">
				<Container>
					<SectionLabel track={false}>
						{filter === "All" ? "All posts" : filter} ·{" "}
						{filter === "All" ? posts.length : filtered.length}
					</SectionLabel>
					{years.map((year) => (
						<div key={year} className="mt-6">
							<p className="pb-3 font-mono text-caption text-fg">{year}</p>
							<ul className="border-t border-line">
								{shown
									.filter((p) => new Date(p.date).getFullYear() === year)
									.map((p) => (
										<PostRow
											key={p.slug}
											slug={p.slug}
											title={p.title}
											date={p.date}
											meta={`${p.minutes} min`}
											excerpt={p.excerpt}
										/>
									))}
							</ul>
						</div>
					))}
					{filtered.length > limit && (
						<div className="mt-6 flex justify-center">
							<button
								type="button"
								onClick={() => setLimit((l) => l + page)}
								className="rounded-full border border-line px-4 py-2.5 text-[14px] font-medium leading-none text-fg transition-colors hover:border-muted/60"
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
