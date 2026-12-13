import Link from "next/link";
import { format } from "date-fns";
import { cx } from "./ui";

/** Writing row. Hover: underline draws left to right, arrow nudges 4 px right in blue (M6). */
export default function PostRow({
	slug,
	title,
	date,
	meta,
	excerpt,
	tag,
	className,
}: {
	slug: string;
	title: string;
	date: string;
	meta?: string;
	excerpt?: string;
	/** Small mono line above the title, e.g. "Part 3 of 9 · Engineering Thinking". */
	tag?: string;
	className?: string;
}) {
	return (
		<li className={cx("border-b border-line", className)}>
			<Link
				href={`/blog/${slug}`}
				className={cx(
					"group grid focus-visible:outline-none",
					meta
						? "gap-2 py-6 xl:grid-cols-[220px_1fr_auto] xl:items-start xl:gap-8"
						: "gap-1.5 py-4 md:grid-cols-[160px_1fr_auto] md:items-center md:gap-6 md:py-5",
				)}
			>
				<time
					dateTime={date}
					className="font-mono text-label uppercase text-muted"
				>
					{format(new Date(date), "MMM d, yyyy")}
					{meta ? ` · ${meta}` : ""}
				</time>
				<span className="min-w-0">
					{tag && (
						<span className="mb-2 block font-mono text-caption uppercase text-muted">
							{tag}
						</span>
					)}
					<span
						className={cx(
							"draw-underline text-fg group-focus-visible:text-accent",
							excerpt
								? "text-[15px] font-medium leading-[1.3] md:text-title"
								: "text-[17px] font-medium leading-[1.4] md:text-body md:font-normal",
						)}
					>
						{title}
					</span>
					{excerpt && (
						<span className="mt-1.5 block text-body-sm text-muted md:text-body">
							{excerpt}
						</span>
					)}
				</span>
				<span
					aria-hidden="true"
					className={cx(
						"hidden font-medium text-muted transition-[transform,color] duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent md:block",
						excerpt ? "text-title md:hidden xl:block" : "text-body",
					)}
				>
					→
				</span>
			</Link>
		</li>
	);
}
