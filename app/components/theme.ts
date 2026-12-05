"use client";

import { useEffect, useState } from "react";

export type Theme = "light" | "dark";

export function currentTheme(): Theme {
	if (typeof document === "undefined") return "light";
	return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

/**
 * Flip the theme. With the View Transitions API the new theme is revealed in a
 * circle growing from `origin` over 500 ms (Motion spec M8); otherwise it just swaps.
 */
export function toggleTheme(origin?: { x: number; y: number }) {
	const next: Theme = currentTheme() === "dark" ? "light" : "dark";
	const apply = () => {
		document.documentElement.classList.toggle("dark", next === "dark");
		try {
			localStorage.setItem("theme", next);
		} catch {
			// Private mode: the theme still applies for this visit.
		}
	};

	const doc = document as Document & {
		startViewTransition?: (cb: () => void) => { ready: Promise<void> };
	};
	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (!doc.startViewTransition || reduced) {
		apply();
		return;
	}

	const x = origin?.x ?? window.innerWidth - 40;
	const y = origin?.y ?? 34;
	const r = Math.hypot(
		Math.max(x, window.innerWidth - x),
		Math.max(y, window.innerHeight - y),
	);
	const transition = doc.startViewTransition(apply);
	transition.ready.then(() => {
		document.documentElement.animate(
			{
				clipPath: [
					`circle(0px at ${x}px ${y}px)`,
					`circle(${r}px at ${x}px ${y}px)`,
				],
			},
			{
				duration: 500,
				easing: "cubic-bezier(0.22, 1, 0.36, 1)",
				pseudoElement: "::view-transition-new(root)",
			},
		);
	});
}

/** Current theme, kept in sync with the class on <html>. */
export function useTheme(): Theme {
	const [theme, setTheme] = useState<Theme>("light");
	useEffect(() => {
		setTheme(currentTheme());
		const obs = new MutationObserver(() => setTheme(currentTheme()));
		obs.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class"],
		});
		return () => obs.disconnect();
	}, []);
	return theme;
}
