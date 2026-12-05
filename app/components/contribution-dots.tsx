"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "./ui";

const LEVEL = ["bg-line", "bg-fg/35", "bg-fg/60", "bg-fg/80", "bg-fg"];

/**
 * Motion M7: on first view the dots fill in column by column, left to right,
 * over 800 ms, like a week-by-week replay.
 */
export default function ContributionDots({
	weeks,
	total,
	username,
}: {
	weeks: number[][];
	total: number;
	username: string;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const [shown, setShown] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) {
					setShown(true);
					io.disconnect();
				}
			},
			{ threshold: 0.3 },
		);
		io.observe(el);
		return () => io.disconnect();
	}, []);

	const step = 800 / Math.max(1, weeks.length);

	return (
		<div>
			<div
				ref={ref}
				role="img"
				aria-label={`${total.toLocaleString("en-US")} GitHub contributions in the last year`}
				className="overflow-x-auto [scrollbar-width:none]"
			>
				<div className="flex min-w-[720px] justify-between">
					{weeks.map((week, wi) => (
						<div key={wi} className="flex flex-col gap-[13px] py-1.5">
							{Array.from({ length: 7 }).map((_, di) => {
								const level = week[di] ?? -1;
								return (
									<span
										key={di}
										className={cx(
											"block size-[9px] rounded-full transition-colors duration-300",
											level < 0
												? "bg-transparent"
												: shown
													? LEVEL[level]
													: "bg-line",
										)}
										style={{
											transitionDelay: shown
												? `${Math.round(wi * step)}ms`
												: undefined,
										}}
									/>
								);
							})}
						</div>
					))}
				</div>
			</div>
			<div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-label uppercase text-muted">
				<p>{total.toLocaleString("en-US")} contributions in the last year</p>
				<a
					href={`https://github.com/${username}`}
					target="_blank"
					rel="noopener noreferrer"
					className="transition-colors hover:text-fg"
				>
					github.com/{username} ↗
				</a>
			</div>
		</div>
	);
}
