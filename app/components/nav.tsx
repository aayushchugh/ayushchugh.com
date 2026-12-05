"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { config } from "../config/config";
import ISTClock from "./ist-clock";
import Mark from "./mark";
import MobileMenu from "./mobile-menu";
import { isActivePath, openCommandMenu } from "./nav-utils";
import ThemeToggle from "./theme-toggle";
import { Container, Kbd, cx } from "./ui";

/**
 * Nav / Desktop: sticky, transparent over the hero. After 80 px of scroll it
 * gains a 12 px backdrop blur and a 1 px bottom border, 150 ms (Motion M4).
 * Below 1024 px the links move into the MENU overlay.
 */
export function Navbar() {
	const pathname = usePathname();
	const [scrolled, setScrolled] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 80);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	// Close the menu on navigation.
	useEffect(() => setMenuOpen(false), [pathname]);

	return (
		<>
			<header
				className={cx(
					"no-print sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-150 ease-out",
					scrolled
						? "border-line bg-bg/80 backdrop-blur-md"
						: "border-transparent bg-transparent",
				)}
			>
				<Container
					as="nav"
					className="flex h-[68px] items-center justify-between gap-6"
				>
					<Link
						href="/"
						className="flex items-center gap-3 text-[15px] font-medium lg:text-base text-fg"
						aria-label="Ayush Chugh, home"
					>
						<Mark size={32} />
						<span>Ayush Chugh</span>
					</Link>

					<ul
						className="hidden items-center gap-7 lg:flex"
						aria-label="Main navigation"
					>
						{config.navigation.map(({ path, name }) => {
							const active = isActivePath(pathname, path);
							return (
								<li key={path}>
									<Link
										href={path}
										aria-current={active ? "page" : undefined}
										className={cx(
											"text-[15px] transition-colors duration-150",
											active
												? "font-medium text-fg"
												: "text-muted hover:text-fg",
										)}
									>
										{name}
									</Link>
								</li>
							);
						})}
					</ul>

					<div className="hidden items-center gap-3 lg:flex">
						<ISTClock className="font-mono text-label text-muted" />
						<button
							type="button"
							onClick={openCommandMenu}
							aria-label="Open command menu"
							className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
						>
							<Kbd className="transition-colors hover:text-fg">⌘K</Kbd>
						</button>
						<ThemeToggle />
					</div>

					<button
						type="button"
						onClick={() => setMenuOpen(true)}
						aria-expanded={menuOpen}
						aria-controls="mobile-menu"
						className="rounded-full border border-line px-4 py-2 font-mono text-label uppercase text-fg lg:hidden"
					>
						Menu
					</button>
				</Container>
			</header>
			<MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
		</>
	);
}
