"use client";

import type { ReactNode } from "react";
import { copyText } from "./toast";
import { Button, cx } from "./ui";

/** Copies `text` (or the current page URL when `currentUrl` is set). */
export default function CopyButton({
	text,
	currentUrl,
	message,
	children,
	variant,
	plain,
	className,
}: {
	text?: string;
	currentUrl?: boolean;
	message?: string;
	children: ReactNode;
	variant?: "primary" | "secondary";
	/** Render as a bare text button instead of a pill. */
	plain?: boolean;
	className?: string;
}) {
	const onClick = () =>
		copyText(currentUrl ? window.location.href : (text ?? ""), message);
	if (plain) {
		return (
			<button type="button" onClick={onClick} className={cx(className)}>
				{children}
			</button>
		);
	}
	return (
		<Button variant={variant} onClick={onClick} className={className}>
			{children}
		</Button>
	);
}
