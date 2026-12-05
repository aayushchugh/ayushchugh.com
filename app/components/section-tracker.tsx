"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Motion M3: the single blue dot jumps to whichever section label has most
 * recently crossed 40% of the viewport. Doubles as a scroll position hint.
 */
export default function SectionTracker() {
	const pathname = usePathname();
	useEffect(() => {
		let frame = 0;
		const update = () => {
			frame = 0;
			const labels = Array.from(
				document.querySelectorAll<HTMLElement>("[data-section-label]"),
			);
			if (!labels.length) return;
			const line = window.innerHeight * 0.4;
			let active = labels[0];
			for (const el of labels) {
				if (el.getBoundingClientRect().top <= line) active = el;
			}
			// At the very bottom, the last label wins.
			if (
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 2
			) {
				active = labels[labels.length - 1];
			}
			for (const el of labels) el.dataset.sectionActive = String(el === active);
		};
		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(update);
		};
		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, [pathname]);
	return null;
}
