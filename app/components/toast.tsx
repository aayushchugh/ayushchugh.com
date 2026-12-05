"use client";

import { useEffect, useState } from "react";

export function toast(message: string) {
	window.dispatchEvent(new CustomEvent("toast", { detail: message }));
}

export async function copyText(text: string, message = "Copied") {
	try {
		await navigator.clipboard.writeText(text);
		toast(message);
	} catch {
		toast("Couldn’t copy. Select it and copy manually.");
	}
}

/** One quiet mono line at the bottom of the screen. */
export function Toaster() {
	const [msg, setMsg] = useState<string | null>(null);
	useEffect(() => {
		let t: ReturnType<typeof setTimeout>;
		const on = (e: Event) => {
			setMsg((e as CustomEvent<string>).detail);
			clearTimeout(t);
			t = setTimeout(() => setMsg(null), 1800);
		};
		window.addEventListener("toast", on);
		return () => {
			window.removeEventListener("toast", on);
			clearTimeout(t);
		};
	}, []);
	return (
		<div
			aria-live="polite"
			className="no-print pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center"
		>
			{msg && (
				<p className="page-in flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 font-mono text-caption uppercase text-fg shadow-[0_8px_24px_rgb(0_0_0/0.08)]">
					<span
						className="size-1.5 rounded-full bg-accent"
						aria-hidden="true"
					/>
					{msg}
				</p>
			)}
		</div>
	);
}
