"use client";

import type { ReactNode } from "react";
import { Button } from "./ui";

/** Opens the print dialog (also how "Download PDF" works until a hosted PDF is set). */
export default function PrintButton({
	children,
	variant = "primary",
}: {
	children: ReactNode;
	variant?: "primary" | "secondary";
}) {
	return (
		<Button variant={variant} onClick={() => window.print()}>
			{children}
		</Button>
	);
}
