import Link from "next/link";
import { format } from "date-fns";
import type { SeriesWithParts } from "app/db/series";
import { formatTotal } from "app/db/series";
import { ButtonLink, Container, SectionLabel, cx } from "./ui";

/** Blog index: one card per series, like a playlist preview (Figma: Blog / Series card). */
export default function SeriesSection({
	series,
}: {
	series: SeriesWithParts[];
}) {
	if (series.length === 0) return null;
	return (
		<section className="border-t border-line py-12 md:py-16 xl:py-20">
			<Container>
				<SectionLabel track={false}>Series</SectionLabel>
				<div className="mt-6 grid gap-6 xl:mt-8">
					{series.map((s) => (
						<SeriesCard key={s.slug} series={s} />
					))}
				</div>
			</Container>
		</section>
	);
}

function SeriesCard({ series: s }: { series: SeriesWithParts }) {
	const href = `/blog/series/${s.slug}`;
	const first = s.parts[0];
	const last = s.parts[s.parts.length - 1];
	const span = `${format(new Date(first.date), "MMM")} – ${format(new Date(last.date), "MMM yyyy")}`;
	const preview = s.parts.slice(0, 4);

	return (
		<article className="grid gap-6 rounded-lg border border-line bg-surface p-5 md:p-8 xl:grid-cols-[480px_1fr] xl:gap-12">
			<div className="flex flex-col items-start gap-4">
				<p className="font-mono text-caption uppercase text-muted">
					{s.parts.length} parts · {s.status === "complete" ? "Complete" : "Ongoing"}
				</p>
				<h2 className="text-title text-fg xl:text-headline">
					<Link href={href} className="hover:text-muted">
						{s.title}
					</Link>
				</h2>
				<p className="text-body-sm text-muted">{s.description}</p>
				<p className="font-mono text-caption uppercase text-muted">
					{formatTotal(s.totalMinutes)} in total · {span}
				</p>
				<div className="mt-1 flex flex-wrap items-center gap-4">
					<ButtonLink href={`/blog/${first.slug}`} variant="secondary">
						Start from part 1
					</ButtonLink>
					<Link
						href={href}
						className="font-mono text-caption uppercase text-fg transition-colors hover:text-muted"
					>
						View all parts →
					</Link>
				</div>
			</div>
			<ol>
				{preview.map((p, i) => (
					<li key={p.slug} className={cx(i === 3 && "hidden xl:block")}>
						<Link
							href={`/blog/${p.slug}`}
							className="-mx-3 flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-bg"
						>
							<span className="w-5 shrink-0 font-mono text-caption text-muted">
								{String(p.part).padStart(2, "0")}
							</span>
							<span className="min-w-0 flex-1 text-body-sm text-fg">
								{p.title}
							</span>
							<span className="shrink-0 font-mono text-caption uppercase text-muted">
								{p.minutes} min
							</span>
						</Link>
					</li>
				))}
				{s.parts.length > 3 && (
					<li className="pl-8 pt-2.5 font-mono text-caption uppercase text-muted">
						<Link href={href} className="hover:text-fg">
							<span className="xl:hidden">+ {s.parts.length - 3} more parts</span>
							{s.parts.length > 4 && (
								<span className="hidden xl:inline">
									+ {s.parts.length - 4} more parts
								</span>
							)}
						</Link>
					</li>
				)}
			</ol>
		</article>
	);
}
