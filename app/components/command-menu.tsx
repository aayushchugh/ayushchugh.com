"use client";

import { useRouter } from "next/navigation";
import {
	type KeyboardEvent as ReactKeyboardEvent,
	useCallback,
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { config } from "../config/config";
import { toggleTheme, useTheme } from "./theme";
import { copyText } from "./toast";
import { Kbd, cx } from "./ui";

type Item = {
	id: string;
	group: string;
	label: string;
	hint?: string;
	keywords?: string;
	run: () => void;
};

type Searchable = { title: string; href: string };

const isTyping = (el: EventTarget | null) =>
	el instanceof HTMLElement &&
	(el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

/**
 * ⌘K command menu (Figma 13, Motion M9): opens from 96% scale with a fade
 * (180 ms); the selected-row highlight slides between rows. Also owns the
 * global shortcuts shown in it: G H, G P, G W, C and T.
 */
export default function CommandMenu({
	posts,
	projects,
}: { posts: Searchable[]; projects: Searchable[] }) {
	const router = useRouter();
	const theme = useTheme();
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [selected, setSelected] = useState(0);
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLDivElement>(null);
	const [highlight, setHighlight] = useState<{
		top: number;
		height: number;
	} | null>(null);

	const go = useCallback(
		(href: string) => {
			setOpen(false);
			if (href.startsWith("http"))
				window.open(href, "_blank", "noopener,noreferrer");
			else router.push(href);
		},
		[router],
	);

	const base = useMemo<Item[]>(
		() => [
			{
				id: "home",
				group: "Navigate",
				label: "Home",
				hint: "G H",
				run: () => go("/"),
			},
			{
				id: "projects",
				group: "Navigate",
				label: "Projects",
				hint: "G P",
				keywords: "work",
				run: () => go("/projects"),
			},
			{
				id: "writing",
				group: "Navigate",
				label: "Writing",
				hint: "G W",
				keywords: "blog posts",
				run: () => go("/blog"),
			},
			{
				id: "story",
				group: "Navigate",
				label: "Story",
				keywords: "about",
				run: () => go("/story"),
			},
			{
				id: "resume",
				group: "Navigate",
				label: "Resume",
				keywords: "cv experience",
				run: () => go("/resume"),
			},
			{
				id: "contact",
				group: "Navigate",
				label: "Contact",
				run: () => go("/contact"),
			},
			{
				id: "community",
				group: "Navigate",
				label: "Community",
				keywords: "discord",
				run: () => go("/community"),
			},
			{
				id: "book",
				group: "Actions",
				label: "Book a 1:1",
				keywords: "call calendar meet",
				run: () => go(config.socials.booking),
			},
			{
				id: "copy-email",
				group: "Actions",
				label: "Copy email",
				hint: "C",
				keywords: config.socials.email,
				run: () => {
					setOpen(false);
					copyText(config.socials.email, "Email copied");
				},
			},
			{
				id: "theme",
				group: "Actions",
				label:
					theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
				hint: "T",
				keywords: "theme dark light",
				run: () => {
					setOpen(false);
					toggleTheme();
				},
			},
			{
				id: "github",
				group: "Elsewhere",
				label: "GitHub",
				hint: "↗",
				run: () => go(config.socials.github),
			},
			{
				id: "x",
				group: "Elsewhere",
				label: "X",
				hint: "↗",
				keywords: "twitter",
				run: () => go(config.socials.twitter),
			},
			{
				id: "linkedin",
				group: "Elsewhere",
				label: "LinkedIn",
				hint: "↗",
				run: () => go(config.socials.linkedin),
			},
		],
		[go, theme],
	);

	const items = useMemo<Item[]>(() => {
		const q = query.trim().toLowerCase();
		if (!q) return base;
		const match = (s: string) => s.toLowerCase().includes(q);
		return [
			...base.filter(
				(i) => match(i.label) || (i.keywords && match(i.keywords)),
			),
			...projects
				.filter((p) => match(p.title))
				.map((p) => ({
					id: p.href,
					group: "Projects",
					label: p.title,
					run: () => go(p.href),
				})),
			...posts
				.filter((p) => match(p.title))
				.slice(0, 8)
				.map((p) => ({
					id: p.href,
					group: "Writing",
					label: p.title,
					run: () => go(p.href),
				})),
		];
	}, [base, posts, projects, query, go]);

	useEffect(() => setSelected(0), [query]);

	// Global shortcuts.
	useEffect(() => {
		let pendingG = 0;
		const onKey = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setOpen((o) => !o);
				return;
			}
			if (open || e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target))
				return;
			const k = e.key.toLowerCase();
			if (pendingG && Date.now() - pendingG < 1000) {
				pendingG = 0;
				if (k === "h") go("/");
				else if (k === "p") go("/projects");
				else if (k === "w") go("/blog");
				return;
			}
			if (k === "g") pendingG = Date.now();
			else if (k === "c") copyText(config.socials.email, "Email copied");
			else if (k === "t") toggleTheme();
		};
		const onOpen = () => setOpen(true);
		window.addEventListener("keydown", onKey);
		window.addEventListener("open-command-menu", onOpen);
		return () => {
			window.removeEventListener("keydown", onKey);
			window.removeEventListener("open-command-menu", onOpen);
		};
	}, [open, go]);

	useEffect(() => {
		if (!open) {
			setQuery("");
			return;
		}
		const prev = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		requestAnimationFrame(() => inputRef.current?.focus());
		return () => {
			document.body.style.overflow = prev;
		};
	}, [open]);

	// Slide the highlight to the selected row.
	useLayoutEffect(() => {
		const row = listRef.current?.querySelector<HTMLElement>(
			`[data-index="${selected}"]`,
		);
		if (!row) return setHighlight(null);
		setHighlight({ top: row.offsetTop, height: row.offsetHeight });
		row.scrollIntoView({ block: "nearest" });
	}, [selected, items, open]);

	const onInputKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
		if (e.key === "ArrowDown") {
			e.preventDefault();
			setSelected((s) => Math.min(items.length - 1, s + 1));
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			setSelected((s) => Math.max(0, s - 1));
		} else if (e.key === "Enter") {
			e.preventDefault();
			items[selected]?.run();
		} else if (e.key === "Escape") {
			e.preventDefault();
			setOpen(false);
		}
	};

	if (!open) return null;

	let index = -1;
	const groups = Array.from(new Set(items.map((i) => i.group)));

	return (
		<div className="no-print fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]">
			<button
				type="button"
				aria-label="Close command menu"
				tabIndex={-1}
				onClick={() => setOpen(false)}
				className="absolute inset-0 cursor-default bg-bg/60 backdrop-blur-[2px] animate-[page-in_150ms_ease-out_both]"
			/>
			<div
				role="dialog"
				aria-modal="true"
				aria-label="Command menu"
				className="relative w-full max-w-[640px] origin-top overflow-hidden rounded-2xl border border-line bg-bg shadow-[0_24px_64px_-12px_rgb(0_0_0/0.18)] animate-[cmdk-in_180ms_cubic-bezier(0.22,1,0.36,1)_both]"
			>
				<div className="flex items-center gap-3 border-b border-line px-5 py-4">
					<input
						ref={inputRef}
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						onKeyDown={onInputKey}
						placeholder="Type a command or search…"
						aria-label="Search"
						role="combobox"
						aria-expanded="true"
						aria-controls="cmdk-list"
						aria-activedescendant={
							items[selected] ? `cmdk-${selected}` : undefined
						}
						className="flex-1 bg-transparent text-body text-fg caret-accent outline-none placeholder:text-muted"
					/>
					<Kbd>ESC</Kbd>
				</div>

				<div
					ref={listRef}
					id="cmdk-list"
					role="listbox"
					className="relative max-h-[min(60vh,440px)] overflow-y-auto p-2"
				>
					{highlight && (
						<div
							aria-hidden="true"
							className="absolute inset-x-2 top-0 rounded-lg bg-surface transition-[transform,height] duration-200 ease-out"
							style={{
								transform: `translateY(${highlight.top}px)`,
								height: highlight.height,
							}}
						/>
					)}
					{items.length === 0 && (
						<p className="px-3 py-6 text-center text-body-sm text-muted">
							Nothing found for “{query}”.
						</p>
					)}
					{groups.map((group) => (
						<div key={group} role="group" aria-label={group}>
							<p className="relative px-3 pb-2 pt-3 font-mono text-caption uppercase text-muted">
								{group}
							</p>
							{items
								.filter((i) => i.group === group)
								.map((item) => {
									index++;
									const i = index;
									const active = i === selected;
									return (
										<div
											key={item.id}
											id={`cmdk-${i}`}
											data-index={i}
											role="option"
											aria-selected={active}
											onMouseMove={() => setSelected(i)}
											onClick={item.run}
											className="relative flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] font-medium text-fg"
										>
											<span
												className={cx(
													"size-1.5 rounded-full bg-accent transition-opacity",
													active ? "opacity-100" : "opacity-0",
												)}
											/>
											<span className="flex-1 truncate">{item.label}</span>
											{item.hint && (
												<span className="font-mono text-caption font-normal text-muted">
													{item.hint}
												</span>
											)}
										</div>
									);
								})}
						</div>
					))}
				</div>

				<div className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-caption uppercase text-muted">
					<span>↑↓ Navigate&nbsp;&nbsp;&nbsp;↵ Open</span>
					<span>ayushchugh.com</span>
				</div>
			</div>
		</div>
	);
}
