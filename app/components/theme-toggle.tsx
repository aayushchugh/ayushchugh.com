"use client";

import { toggleTheme, useTheme } from "./theme";
import { cx } from "./ui";

/** 32 px round toggle: a half-filled circle, like the Figma Theme toggle. */
export default function ThemeToggle({ className }: { className?: string }) {
	const theme = useTheme();
	return (
		<button
			type="button"
			onClick={(e) => {
				const r = e.currentTarget.getBoundingClientRect();
				toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
			}}
			aria-label={
				theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
			}
			title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
			className={cx(
				"grid size-8 place-items-center rounded-full border border-line text-fg transition-colors duration-150 hover:border-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
				className,
			)}
		>
			<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
				<circle
					cx="7"
					cy="7"
					r="6"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.5"
				/>
				<path d="M7 1a6 6 0 0 1 0 12z" fill="currentColor" />
			</svg>
		</button>
	);
}
