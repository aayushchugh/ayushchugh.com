import Link from "next/link";
import type { Metadata } from "next";
import DotField from "./components/dot-field";
import { Container, SectionLabel, cx } from "./components/ui";
import { config } from "./config/config";

export const metadata: Metadata = {
	title: "404 - Page Not Found",
	description: "The page you're looking for doesn't exist.",
	robots: {
		index: false,
		follow: true,
	},
};

export default function NotFound() {
	return (
		<section className="relative isolate overflow-hidden">
			<DotField className="[mask-image:radial-gradient(ellipse_30%_60%_at_0%_0%,#000_20%,transparent_100%)]" />
			<Container className="pb-24 pt-[93px] md:pb-32 xl:pt-[159px]">
				<SectionLabel>Error 404</SectionLabel>
				<h1 className="title mt-[18px] text-display text-fg md:mt-6">
					This page wandered off.
				</h1>
				<p className="mt-[18px] max-w-[820px] text-body text-muted md:mt-6 md:text-title">
					The link may be old, or the page moved. Try one of these instead, or
					press ⌘K to search.
				</p>
				<ul className="mt-9 flex flex-wrap gap-3">
					{config.pages
						.filter((p) => p.path !== "/community")
						.map((p, i) => (
							<li key={p.path}>
								<Link
									href={p.path}
									className={cx(
										"inline-flex rounded-full px-5 py-3 text-[15px] font-medium leading-none transition-colors duration-150",
										i === 0
											? "bg-fg text-bg hover:bg-fg/85"
											: "border border-line text-fg hover:border-muted/60",
									)}
								>
									{p.name}
								</Link>
							</li>
						))}
				</ul>
			</Container>
		</section>
	);
}
