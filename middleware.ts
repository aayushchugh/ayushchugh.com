import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
	const host = request.headers.get("host") || "";
	if (host.startsWith("www.")) {
		// Behind nginx, request.url carries the app's internal protocol and port,
		// so build the redirect from the public address instead.
		const { pathname, search } = request.nextUrl;
		return NextResponse.redirect(
			`https://ayushchugh.com${pathname}${search}`,
			301,
		);
	}
}

export const config = {
	matcher: "/((?!_next/static|_next/image|favicon).*)",
};
