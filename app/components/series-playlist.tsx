"use client";

import Link from "next/link";
import { format } from "date-fns";
import { useReadParts } from "./series-progress";
import { ButtonLink, cx } from "./ui";

type Part = {
	slug: string;
	title: string;
	date: string;
	minutes: number;
	excerpt: string;
	part: number;
};

function useProgress(parts: Part[]) {
	const read = useReadParts();
	const readCount = parts.filter((p) => read.includes(p.slug)).length;
	const upNext =
		readCount > 0 ? parts.find((p) => !read.includes(p.slug)) : undefined;
	return { read, readCount, upNext };
}

/** Series page buttons: continue where you left off, or start from part 1. */
export function SeriesActions({ parts }: { parts: Part[] }) {
	const { readCount, upNext } = useProgress(parts);
	const first = parts[0];
	return (
		<div className="mt-6 flex flex-col gap-4">
			{readCount > 0 && (
				<p className="font-mono text-caption uppercase text-muted">
					{readCount} of {parts.length} read on this device
				</p>
			)}
			<div className="flex flex-wrap gap-3">
				{upNext ? (
					<>
						<ButtonLink href={`/blog/${upNext.slug}`}>
							Continue with part {upNext.part}
						</ButtonLink>
						<ButtonLink href={`/blog/${first.slug}`} variant="secondary">
							Start from part 1
						</ButtonLink>
					</>
				) : (
					<ButtonLink
						href={`/blog/${first.slug}`}
						variant={readCount > 0 ? "secondary" : "primary"}
					>
						{readCount > 0 ? "Read again from part 1" : "Start from part 1"}
					</ButtonLink>
				)}
			</div>
		</div>
	);
}

/** Every part in order (Figma: Blog / Series part, Size=Large). */
export function SeriesPartList({ parts }: { parts: Part[] }) {
	const { read, upNext } = useProgress(parts);
	return (
		<ol className="mt-6 border-t border-line">
			{parts.map((p) => {
				const isRead = read.includes(p.slug);
				const isNext = upNext?.slug === p.slug;
				return (
					<li key={p.slug} className="border-b border-line">
						<Link
							href={`/blog/${p.slug}`}
							className="group grid grid-cols-[28px_1fr] gap-3 py-6 md:grid-cols-[48px_1fr_auto] md:gap-8 md:py-7"
						>
							<span
								aria-hidden="true"
								className="text-body font-medium text-muted md:text-title"
							>
								{isRead ? "✓" : String(p.part).padStart(2, "0")}
							</span>
							<span className="min-w-0">
								<span className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-caption uppercase text-muted">
									<time dateTime={p.date}>
										{format(new Date(p.date), "MMM d, yyyy")}
									</time>
									<span>· {p.minutes} min</span>
									{isNext && (
										<span className="flex items-center gap-2 text-fg md:hidden">
											<span className="size-1.5 rounded-full bg-accent" />
											Up next
										</span>
									)}
								</span>
								<span
									className={cx(
										"draw-underline mt-2 block text-body font-medium md:text-title",
										isRead ? "text-muted" : "text-fg",
									)}
								>
									<span className="sr-only">
										Part {p.part}
										{isRead ? ", read" : ""}:{" "}
									</span>
									{p.title}
								</span>
								<span className="mt-2 block text-body-sm text-muted">
									{p.excerpt}
								</span>
							</span>
							<span className="hidden pt-1.5 font-mono text-caption uppercase md:block">
								{isNext ? (
									<span className="flex items-center gap-2 text-fg">
										<span className="size-1.5 rounded-full bg-accent" />
										Up next
									</span>
								) : isRead ? (
									<span className="text-muted">Read</span>
								) : (
									<span
										aria-hidden="true"
										className="inline-block font-sans text-body-sm text-muted transition-[transform,color] duration-200 ease-out group-hover:translate-x-1 group-hover:text-fg"
									>
										→
									</span>
								)}
							</span>
						</Link>
					</li>
				);
			})}
		</ol>
	);
}
