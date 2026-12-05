"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { config } from "../config/config";
import Mark from "./mark";
import { isActivePath, openCommandMenu } from "./nav-utils";
import { toggleTheme, useTheme } from "./theme";
import { Container, Dot } from "./ui";

/** Figma 12, "Menu open" (tablet and mobile). */
export default function MobileMenu({
	open,
	onClose,
}: { open: boolean; onClose: () => void }) {
	const pathname = usePathname();
	const theme = useTheme();
	const closeRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) return;
		const prev = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		closeRef.current?.focus();
		const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
		window.addEventListener("keydown", onKey);
		return () => {
			document.body.style.overflow = prev;
			window.removeEventListener("keydown", onKey);
		};
	}, [open, onClose]);

	return (
		<div
			id="mobile-menu"
			role="dialog"
			aria-modal="true"
			aria-label="Menu"
			hidden={!open}
			className="no-print fixed inset-0 z-50 bg-bg lg:hidden"
		>
			<div className="page-in flex h-full flex-col">
				<Container className="flex h-[68px] shrink-0 items-center justify-between">
					<Link
						href="/"
						onClick={onClose}
						className="flex items-center gap-3 text-base font-medium text-fg"
					>
						<Mark size={32} />
						<span>Ayush Chugh</span>
					</Link>
					<button
						ref={closeRef}
						type="button"
						onClick={onClose}
						className="rounded-full border border-line px-4 py-2 font-mono text-label uppercase text-fg"
					>
						Close
					</button>
				</Container>

				<Container as="nav" className="mt-6 flex-1 overflow-y-auto">
					<ul className="border-t border-line">
						{config.pages.map(({ path, name }, i) => {
							const active = isActivePath(pathname, path);
							return (
								<li
									key={path}
									className="rise-in border-b border-line"
									style={{ ["--i" as string]: i }}
								>
									<Link
										href={path}
										onClick={onClose}
										aria-current={active ? "page" : undefined}
										className="group flex items-center gap-4 py-4"
									>
										<span className="w-6 font-mono text-label text-muted">
											{String(i + 1).padStart(2, "0")}
										</span>
										<span className="text-[28px] font-semibold tracking-[-0.03em] text-fg">
											{name}
										</span>
										{active && <Dot className="ml-1" />}
										<span
											aria-hidden="true"
											className="ml-auto text-2xl text-muted transition-transform duration-150 group-hover:translate-x-1"
										>
											→
										</span>
									</Link>
								</li>
							);
						})}
					</ul>
				</Container>

				<Container className="flex shrink-0 items-center justify-between py-6 font-mono text-label uppercase">
					<button
						type="button"
						onClick={() => {
							onClose();
							openCommandMenu();
						}}
						className="uppercase text-muted hover:text-fg"
					>
						⌘K&nbsp;&nbsp;Search
					</button>
					<button
						type="button"
						onClick={(e) => {
							const r = e.currentTarget.getBoundingClientRect();
							toggleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
						}}
						className="uppercase text-fg"
					>
						Theme · {theme === "dark" ? "Dark" : "Light"}
					</button>
				</Container>
			</div>
		</div>
	);
}
