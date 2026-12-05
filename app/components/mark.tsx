import { cx } from "./ui";

const CDN = "https://cdn.ayushchugh.com/portfolio/brand";

/** The round C and A mark. Light and dark versions swap with the theme class. */
export default function Mark({
	size = 32,
	className,
}: { size?: number; className?: string }) {
	return (
		<span
			className={cx("relative inline-block shrink-0", className)}
			style={{ width: size, height: size }}
		>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				src={`${CDN}/logo-light-192.png`}
				width={size}
				height={size}
				alt=""
				aria-hidden="true"
				className="block dark:hidden"
			/>
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img
				src={`${CDN}/logo-dark-192.png`}
				width={size}
				height={size}
				alt=""
				aria-hidden="true"
				className="hidden dark:block"
			/>
		</span>
	);
}
