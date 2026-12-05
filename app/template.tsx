import type { ReactNode } from "react";

/** Motion M10: incoming page content rises 8 px and fades in over 300 ms. The nav never moves. */
export default function Template({ children }: { children: ReactNode }) {
	return <div className="page-in">{children}</div>;
}
