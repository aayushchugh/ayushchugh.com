import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export const cx = (...classes: (string | false | null | undefined)[]) =>
	classes.filter(Boolean).join(" ");

/** 1232 px content column: 104 px side padding at desktop, 40 at tablet, 24 on mobile. */
export function Container({
	children,
	className,
	as: Tag = "div",
}: {
	children: ReactNode;
	className?: string;
	as?: "div" | "section" | "header" | "footer" | "nav";
}) {
	return (
		<Tag
			className={cx(
				"mx-auto w-full max-w-site px-6 md:px-12 xl:px-[104px]",
				className,
			)}
		>
			{children}
		</Tag>
	);
}

/**
 * Mono section label ("01 / WORK"). The blue dot marks the section in view;
 * SectionTracker keeps exactly one active at a time.
 */
export function SectionLabel({
	children,
	className,
	as: Tag = "p",
	track = true,
}: {
	children: ReactNode;
	className?: string;
	as?: "p" | "h2" | "span";
	/** Set false for labels that should never get the dot. */
	track?: boolean;
}) {
	return (
		<Tag
			data-section-label={track ? "" : undefined}
			className={cx(
				"relative flex items-center gap-2.5 font-mono text-label uppercase text-muted",
				className,
			)}
		>
			{track && (
				<span
					aria-hidden="true"
					className="section-dot absolute left-0 size-1.5 rounded-full bg-accent"
				/>
			)}
			<span>{children}</span>
		</Tag>
	);
}

/** Small mono uppercase text (brand/caption and brand/label without the dot). */
export function Mono({
	children,
	className,
	as: Tag = "span",
}: {
	children: ReactNode;
	className?: string;
	as?: "span" | "p" | "dt" | "time" | "div";
}) {
	return (
		<Tag className={cx("font-mono text-label uppercase text-muted", className)}>
			{children}
		</Tag>
	);
}

type ButtonVariant = "primary" | "secondary";

const buttonClass = (variant: ButtonVariant, className?: string) =>
	cx(
		"inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-3 text-[15px] font-medium leading-5 transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
		variant === "primary"
			? "bg-fg text-bg hover:bg-fg/85"
			: "border border-line bg-bg text-fg hover:border-muted/60",
		className,
	);

/** Pill button (Figma: Button, Primary / Secondary). Renders a link. */
export function ButtonLink({
	href,
	variant = "primary",
	className,
	children,
	external,
	...rest
}: {
	href: string;
	variant?: ButtonVariant;
	className?: string;
	children: ReactNode;
	external?: boolean;
} & Omit<ComponentProps<"a">, "href">) {
	const isExternal = external ?? /^(https?:|mailto:)/.test(href);
	if (isExternal) {
		return (
			<a
				href={href}
				className={buttonClass(variant, className)}
				{...(href.startsWith("http")
					? { target: "_blank", rel: "noopener noreferrer" }
					: {})}
				{...rest}
			>
				{children}
			</a>
		);
	}
	return (
		<Link
			href={href}
			className={buttonClass(variant, className)}
			{...(rest as object)}
		>
			{children}
		</Link>
	);
}

export function Button({
	variant = "primary",
	className,
	children,
	...rest
}: {
	variant?: ButtonVariant;
	className?: string;
	children: ReactNode;
} & ComponentProps<"button">) {
	return (
		<button type="button" className={buttonClass(variant, className)} {...rest}>
			{children}
		</button>
	);
}

/** Keyboard hint chip (Figma: Kbd). */
export function Kbd({
	children,
	className,
}: { children: ReactNode; className?: string }) {
	return (
		<kbd
			className={cx(
				"inline-flex items-center rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-caption text-muted",
				className,
			)}
		>
			{children}
		</kbd>
	);
}

/** Mono chip used for filters and skills. */
export function Chip({
	children,
	active,
	className,
}: {
	children: ReactNode;
	active?: boolean;
	className?: string;
}) {
	return (
		<span
			className={cx(
				"inline-flex items-center gap-1.5 rounded-full border px-3.5 py-[7px] font-mono text-label uppercase transition-colors duration-150",
				active ? "border-fg bg-fg text-bg" : "border-line text-fg",
				className,
			)}
		>
			{children}
		</span>
	);
}

/** Big page title block used at the top of every inner page. */
export function PageIntro({
	label,
	title,
	children,
	className,
	titleClassName,
	top = "pt-[44px] md:pt-[68px] xl:pt-24",
	bottom = "pb-12 md:pb-14",
}: {
	top?: string;
	bottom?: string;
	label: ReactNode;
	title: ReactNode;
	children?: ReactNode;
	className?: string;
	titleClassName?: string;
}) {
	return (
		<Container
			as="header"
			className={cx(bottom, top, className)}
		>
			<SectionLabel className="rise-in">{label}</SectionLabel>
			<h1
				style={{ ["--i" as string]: 1 }}
				className={cx(
					"rise-in title mt-[18px] text-display text-fg md:mt-6",
					titleClassName,
				)}
			>
				{title}
			</h1>
			{children && (
				<div
					style={{ ["--i" as string]: 2 }}
					className="rise-in mt-[18px] max-w-[820px] md:mt-6"
				>
					{children}
				</div>
			)}
		</Container>
	);
}

/** Two-column section: label on the left, content on the right (detail pages). */
export function SplitSection({
	label,
	title,
	children,
	className,
	id,
}: {
	label: ReactNode;
	title?: ReactNode;
	children: ReactNode;
	className?: string;
	id?: string;
}) {
	return (
		<section
			id={id}
			className={cx("border-t border-line py-[42px] md:py-[57px] xl:py-[75px]", className)}
		>
			<Container className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.5fr)] lg:gap-10 xl:grid-cols-[296px_1fr] xl:gap-8">
				<div>
					<SectionLabel>{label}</SectionLabel>
				</div>
				<div className="min-w-0">
					{title && <h2 className="mb-3 text-headline text-fg xl:mb-2.5">{title}</h2>}
					{children}
				</div>
			</Container>
		</section>
	);
}

/** Numbered list rows ("01  Flight search…"). */
export function NumberedList({ items }: { items: string[] }) {
	return (
		<ol className="border-t border-line">
			{items.map((item, i) => (
				<li
					key={item}
					className="flex gap-6 border-b border-line py-8 xl:py-[30px]"
				>
					<span className="w-10 shrink-0 pt-0.5 font-mono text-label text-muted">
						{String(i + 1).padStart(2, "0")}
					</span>
					<span className="text-body-sm text-fg md:text-body">{item}</span>
				</li>
			))}
		</ol>
	);
}

/** Facts grid under a detail page intro (ROLE / TIMELINE / STACK…). */
export function Facts({
	facts,
}: { facts: { label: string; value: string }[] }) {
	return (
		<dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 lg:grid-cols-4">
			{facts.map((f) => (
				<div key={f.label}>
					<dt className="font-mono text-label uppercase text-muted">
						{f.label}
					</dt>
					<dd className="mt-1.5 text-body-sm text-fg md:text-body">{f.value}</dd>
				</div>
			))}
		</dl>
	);
}

export const Dot = ({ className }: { className?: string }) => (
	<span
		aria-hidden="true"
		className={cx("inline-block size-1.5 rounded-full bg-accent", className)}
	/>
);

/** "↗" for links that leave the site. */
export const External = () => (
	<span aria-hidden="true" className="text-[0.9em]">
		↗
	</span>
);

/** Copy that changes per breakpoint, as the Figma frames do: sm < 768 <= md < 1024 <= lg. */
export function Responsive({
	lg,
	md,
	sm,
}: { lg: ReactNode; md?: ReactNode; sm?: ReactNode }) {
	const m = md ?? lg;
	const s = sm ?? lg;
	return (
		<>
			<span className="md:hidden">{s}</span>
			<span className="hidden md:inline lg:hidden">{m}</span>
			<span className="hidden lg:inline">{lg}</span>
		</>
	);
}
