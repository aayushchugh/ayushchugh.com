import { cx } from "./ui";

/** The single blue arc: a 1 px accent circle, partly off-canvas, that draws itself in. */
export default function AccentArc({
	className,
	opacity = 1,
}: { className?: string; opacity?: number }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 100 100"
			className={cx(
				"arc-draw pointer-events-none absolute overflow-visible",
				className,
			)}
			style={{ opacity }}
		>
			<circle
				cx="50"
				cy="50"
				r="49.75"
				fill="none"
				stroke="#47A3F3"
				strokeWidth="1"
				vectorEffect="non-scaling-stroke"
				pathLength={1}
				transform="rotate(200 50 50)"
			/>
		</svg>
	);
}
