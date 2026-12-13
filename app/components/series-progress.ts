"use client";

import { useEffect, useState } from "react";

/** Parts a reader has finished, kept on this device only (no sign-in). */
const KEY = "series-read";
const EVENT = "series-read-change";

function read(): string[] {
	try {
		const value = JSON.parse(localStorage.getItem(KEY) ?? "[]");
		return Array.isArray(value) ? value : [];
	} catch {
		return [];
	}
}

export function markRead(slug: string) {
	const current = read();
	if (current.includes(slug)) return;
	try {
		localStorage.setItem(KEY, JSON.stringify([...current, slug]));
		window.dispatchEvent(new Event(EVENT));
	} catch {
		// Storage can be full or blocked; progress is a nice-to-have.
	}
}

/** Read slugs. Empty on the server and on first render, filled after mount. */
export function useReadParts() {
	const [parts, setParts] = useState<string[]>([]);
	useEffect(() => {
		const sync = () => setParts(read());
		sync();
		window.addEventListener(EVENT, sync);
		window.addEventListener("storage", sync);
		return () => {
			window.removeEventListener(EVENT, sync);
			window.removeEventListener("storage", sync);
		};
	}, []);
	return parts;
}
