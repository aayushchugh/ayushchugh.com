"use client";

import { useEffect, useState } from "react";
import { cx } from "./ui";

/**
 * Sticky "Chapters" / "On this page" list. The blue dot follows the section
 * that has crossed 40% of the viewport.
 */
export default function ChapterNav({
	chapters,
	label = "Chapters",
	numbered = true,
}: {
	chapters: { id: string; title: string }[];
	label?: string;
	numbered?: boolean;
}) {
	const [active, setActive] = useState(chapters[0]?.id);

	useEffect(() => {
		let frame = 0;
		const update = () => {
			frame = 0;
			const line = window.innerHeight * 0.4;
			let current = chapters[0]?.id;
			for (const c of chapters) {
				const el = document.getElementById(c.id);
				if (el && el.getBoundingClientRect().top <= line) current = c.id;
			}
			setActive(current);
		};
		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
		};
	}, [chapters]);

	return (
		<nav aria-label={label} className="hidden md:block">
			<div className="sticky top-28">
				<p className="font-mono text-caption uppercase text-muted">{label}</p>
				<ol className="mt-5 space-y-3">
					{chapters.map((c, i) => {
						const on = c.id === active;
						return (
							<li key={c.id}>
								<a
									href={`#${c.id}`}
									aria-current={on ? "location" : undefined}
									className={cx(
										"relative flex items-baseline gap-2 text-[13px] transition-colors duration-150",
										on ? "text-fg" : "text-muted hover:text-fg",
									)}
								>
									<span
										aria-hidden="true"
										className={cx(
											"absolute -left-3 top-[0.55em] size-1.5 rounded-full bg-accent transition-opacity duration-300",
											on ? "opacity-100" : "opacity-0",
										)}
									/>
									{numbered && (
										<span className="font-mono text-caption">
											{String(i + 1).padStart(2, "0")}
										</span>
									)}
									<span>{c.title}</span>
								</a>
							</li>
						);
					})}
				</ol>
			</div>
		</nav>
	);
}
