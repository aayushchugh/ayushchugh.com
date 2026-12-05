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
	chapters: { id: string; title: string; short?: string }[];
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

	const compact = numbered ? (
		<nav aria-label={label} className="lg:hidden">
			<ol className="flex flex-wrap gap-2">
				{chapters.map((c, i) => (
					<li key={c.id}>
						<a
							href={`#${c.id}`}
							className="inline-flex rounded-full border border-line px-3 py-1.5 font-mono text-label uppercase text-fg transition-colors duration-150 hover:border-muted"
						>
							{String(i + 1).padStart(2, "0")} {c.short ?? c.title}
						</a>
					</li>
				))}
			</ol>
		</nav>
	) : (
		<details className="group rounded-xl border border-line lg:hidden">
			<summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-mono text-label uppercase text-fg [&::-webkit-details-marker]:hidden">
				{label}
				<span
					aria-hidden="true"
					className="text-muted group-open:rotate-45 transition-transform"
				>
					+
				</span>
			</summary>
			<ol className="space-y-3 border-t border-line px-4 py-4">
				{chapters.map((c) => (
					<li key={c.id}>
						<a
							href={`#${c.id}`}
							className="text-[15px] text-muted transition-colors hover:text-fg"
						>
							{c.title}
						</a>
					</li>
				))}
			</ol>
		</details>
	);

	return (
		<>
			{compact}
			<nav aria-label={label} className="hidden lg:block">
				<div className="sticky top-28">
					<p className="font-mono text-label uppercase text-muted">{label}</p>
					<ol className="mt-3 space-y-[15px]">
						{chapters.map((c, i) => {
							const on = c.id === active;
							return (
								<li key={c.id}>
									<a
										href={`#${c.id}`}
										aria-current={on ? "location" : undefined}
										className={cx(
											"relative flex items-baseline gap-2 text-[15px] transition-colors duration-150",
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
											<span className="font-mono text-label">
												{String(i + 1).padStart(2, "0")}
											</span>
										)}
										<span className="xl:whitespace-nowrap">{c.title}</span>
									</a>
								</li>
							);
						})}
					</ol>
				</div>
			</nav>
		</>
	);
}
