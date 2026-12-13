"use client";

import { useEffect, useRef } from "react";
import { markRead } from "./series-progress";

/** Marks a series part as read once the reader reaches the end of the post. */
export default function SeriesReadTracker({ slug }: { slug: string }) {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const observer = new IntersectionObserver((entries) => {
			if (entries.some((e) => e.isIntersecting)) {
				markRead(slug);
				observer.disconnect();
			}
		});
		observer.observe(el);
		return () => observer.disconnect();
	}, [slug]);
	return <div ref={ref} aria-hidden="true" className="h-px" />;
}
