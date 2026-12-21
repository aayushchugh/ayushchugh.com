"use client";

import Link from "next/link";
import { useState } from "react";
import { useReadParts } from "./series-progress";
import { cx } from "./ui";

type Part = { slug: string; title: string; minutes: number; part: number };

/**
 * Series navigator above the first paragraph of a post (Figma: Blog / Series panel).
 * Collapsed by default: where you are and what comes next. No blue here, the
 * post page already uses it for the active "On this page" item.
 */
export default function SeriesPanel({
	seriesSlug,
	title,
	parts,
	total = parts.length,
	current,
}: {
	seriesSlug: string;
	title: string;
	parts: Part[];
	/** Planned number of parts, which can be more than the published ones. */
	total?: number;
	current: string;
}) {
	const [open, setOpen] = useState(false);
	const read = useReadParts();
	const index = parts.findIndex((p) => p.slug === current);
	const next = parts[index + 1];
	const listId = `series-${seriesSlug}-parts`;

	return (
		<nav
			aria-label={`${title} series`}
			className="no-print mb-10 rounded-xl border border-line bg-bg px-5 py-5 md:px-6"
		>
			<div className="flex items-end justify-between gap-4">
				<div className="min-w-0">
					<p className="font-mono text-caption uppercase text-muted">
						Series · Part {index + 1} of {total}
					</p>
					<p className="mt-1.5 text-body font-medium text-fg">{title}</p>
				</div>
				<Link
					href={`/blog/series/${seriesSlug}`}
					className="shrink-0 font-mono text-caption uppercase text-fg transition-colors hover:text-muted"
				>
					View series →
				</Link>
			</div>

			<div aria-hidden="true" className="mt-4 flex gap-1">
				{parts.map((p, i) => (
					<span
						key={p.slug}
						className={cx(
							"h-[3px] flex-1 rounded-full",
							i <= index ? "bg-fg" : "bg-line",
						)}
					/>
				))}
			</div>

			{open ? (
				<ol id={listId} className="mt-3">
					{parts.map((p) => (
						<li key={p.slug}>
							<PartRow
								part={p}
								state={
									p.slug === current
										? "current"
										: read.includes(p.slug)
											? "read"
											: "default"
								}
							/>
						</li>
					))}
				</ol>
			) : (
				next && (
					<div className="mt-3">
						<PartRow part={next} state="default" meta="Up next" />
					</div>
				)
			)}

			<button
				type="button"
				aria-expanded={open}
				aria-controls={listId}
				onClick={() => setOpen((o) => !o)}
				className="mt-3 font-mono text-caption uppercase text-muted transition-colors hover:text-fg"
			>
				{open ? "Hide parts ↑" : `Show all ${parts.length} parts ↓`}
			</button>
		</nav>
	);
}

/** Figma: Blog / Series part, Size=Compact. */
function PartRow({
	part,
	state,
	meta,
}: {
	part: Part;
	state: "default" | "current" | "read";
	meta?: string;
}) {
	const marker =
		state === "current" ? (
			<span className="size-1.5 rounded-full bg-fg" />
		) : (
			<span className="font-mono text-caption text-muted">
				{state === "read" ? "✓" : String(part.part).padStart(2, "0")}
			</span>
		);
	const body = (
		<>
			<span
				aria-hidden="true"
				className="flex size-5 shrink-0 items-center justify-center"
			>
				{marker}
			</span>
			<span
				className={cx(
					"min-w-0 flex-1 text-body-sm",
					state === "current" && "font-medium text-fg",
					state === "read" && "text-muted",
					state === "default" && "text-fg",
				)}
			>
				<span className="sr-only">
					Part {part.part}
					{state === "read" ? ", read" : ""}:{" "}
				</span>
				{part.title}
			</span>
			<span
				className={cx(
					"shrink-0 font-mono text-caption uppercase",
					state === "current" ? "text-fg" : "text-muted",
				)}
			>
				{state === "current" ? "Reading" : (meta ?? `${part.minutes} min`)}
			</span>
		</>
	);

	if (state === "current") {
		return (
			<span
				aria-current="page"
				className="-mx-3 flex items-center gap-3 rounded-lg bg-surface px-3 py-2.5"
			>
				{body}
			</span>
		);
	}
	return (
		<Link
			href={`/blog/${part.slug}`}
			className="-mx-3 flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface"
		>
			{body}
		</Link>
	);
}
