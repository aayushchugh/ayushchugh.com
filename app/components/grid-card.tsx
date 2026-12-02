import type { FC, ReactNode } from "react";

interface GridCardProps {
	children: ReactNode;
	className?: string;
	/** Accent ring in the bottom-right corner, as on the share images. */
	ring?: boolean;
	/** Small accent dot near the top, as on the share images. */
	dot?: boolean;
	as?: "div" | "header" | "section";
}

/**
 * The brand kit's "card with grid": page background, hairline border,
 * a dot grid that fades out behind the text, and an optional accent ring.
 */
const GridCard: FC<GridCardProps> = ({
	children,
	className = "",
	ring = false,
	dot = false,
	as: Tag = "div",
}) => {
	return (
		<Tag
			className={`relative isolate overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-ink ${className}`}
		>
			<div
				aria-hidden="true"
				className="grid-card-dots pointer-events-none absolute inset-0 -z-10"
			/>
			{ring && (
				<div
					aria-hidden="true"
					className="grid-card-ring pointer-events-none absolute left-[74%] top-[59.5%] -z-10 aspect-square w-[47.25%] min-w-[260px] rounded-full"
				/>
			)}
			{dot && (
				<span
					aria-hidden="true"
					className="pointer-events-none absolute left-[62.7%] top-[12.7%] -z-10 h-2 w-2 rounded-full bg-accent"
				/>
			)}
			{children}
		</Tag>
	);
};

export default GridCard;
