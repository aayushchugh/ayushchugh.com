"use client";

import {
	type ReactElement,
	type ReactNode,
	isValidElement,
	useRef,
} from "react";
import { copyText } from "./toast";

/** Fenced code block with a mono header (language) and a COPY button. */
export default function CodeBlock({
	children,
	...props
}: { children?: ReactNode }) {
	const ref = useRef<HTMLPreElement>(null);
	const child = isValidElement(children)
		? (children as ReactElement<{ className?: string }>)
		: null;
	const lang = child?.props.className?.match(/language-([\w-]+)/)?.[1];

	return (
		<div className="not-prose my-6 overflow-hidden rounded-xl border border-line bg-surface">
			<div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-caption uppercase text-muted">
				<span>{lang ?? "Code"}</span>
				<button
					type="button"
					onClick={() => copyText(ref.current?.innerText ?? "", "Code copied")}
					className="uppercase transition-colors hover:text-fg"
				>
					Copy
				</button>
			</div>
			<pre
				ref={ref}
				{...props}
				className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.6] text-fg"
			>
				{children}
			</pre>
		</div>
	);
}
