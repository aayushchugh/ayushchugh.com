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
	className,
}: {
	slug: string;
	title: string;
	date: string;
	meta?: string;
	excerpt?: string;
	className?: string;
}) {
	return (
		<li className={cx("border-b border-line", className)}>
			<Link
				href={`/blog/${slug}`}
				className={cx(
					"group grid gap-2 py-5 focus-visible:outline-none md:items-baseline md:gap-6",
					meta
						? "md:grid-cols-[200px_1fr_auto]"
						: "md:grid-cols-[160px_1fr_auto]",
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
					<span className="draw-underline text-body text-fg group-focus-visible:text-accent">
						{title}
					</span>
					{excerpt && (
						<span className="mt-1 block text-body-sm text-muted">
							{excerpt}
						</span>
					)}
				</span>
				<span
					aria-hidden="true"
					className="hidden text-body font-medium text-fg transition-[transform,color] duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent md:block"
				>
					→
				</span>
			</Link>
		</li>
	);
}
