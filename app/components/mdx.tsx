import Link from "next/link";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkTable from "./remark-table";
import { TweetComponent } from "./tweet";
import { highlight } from "sugar-high";
import React from "react";
import CodeBlock from "./code-block";
import { getBlogPosts, slugify } from "../db/blog";

function Table({ data }) {
	let headers = data.headers.map((header, index) => (
		<th key={index}>{header}</th>
	));
	let rows = data.rows.map((row, index) => (
		<tr key={index}>
			{row.map((cell, cellIndex) => (
				<td key={cellIndex}>{cell}</td>
			))}
		</tr>
	));

	return (
		<table>
			<thead>
				<tr>{headers}</tr>
			</thead>
			<tbody>{rows}</tbody>
		</table>
	);
}

// Markdown tables (GFM). The wrapper scrolls sideways on narrow screens so the page never overflows.
function MarkdownTable(props) {
	return (
		<div className="table-wrap">
			<table {...props} />
		</div>
	);
}

// Slugs of posts that exist in /content. Read once per server process.
let publishedSlugs: Set<string> | null = null;
function isPublishedPost(slug: string) {
	if (!publishedSlugs) {
		publishedSlugs = new Set(getBlogPosts().map((post) => post.slug));
	}
	return publishedSlugs.has(slug);
}

function CustomLink(props) {
	let href = props.href;

	// A link to a blog post that isn't published yet (for example a later part
	// of a series) shows as plain text, so readers never land on a 404.
	// It becomes a link by itself once that post is added.
	const blogMatch = href.match(/^\/blog\/([^/?#]+)\/?(?:[?#].*)?$/);
	if (blogMatch && !isPublishedPost(blogMatch[1])) {
		return <>{props.children}</>;
	}

	if (href.startsWith("/")) {
		return (
			<Link href={href} {...props}>
				{props.children}
			</Link>
		);
	}

	if (href.startsWith("#")) {
		return <a {...props} />;
	}

	return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

function RoundedImage(props) {
	return (
		<div className="flex items-center justify-center">
			<Image
				alt={props.alt}
				className="rounded-lg text-center"
				width={props.width || 1200}
				height={props.height || 630}
				{...props}
			/>
		</div>
	);
}

function Video({ src, caption, className, poster, ...rest }) {
	return (
		<figure className="my-8 flex flex-col items-center">
			<div className="w-full max-w-4xl overflow-hidden rounded-lg">
				<video
					className={`w-full rounded-lg my-0 h-auto ${className || ""}`}
					controls
					playsInline
					preload="metadata"
					src={src}
					poster={poster}
					{...rest}
				/>
			</div>
			{caption ? (
				<figcaption className="mt-2 font-mono text-caption text-muted">
					{caption}
				</figcaption>
			) : null}
		</figure>
	);
}

function Callout(props) {
	return (
		<div className="px-4 py-3 border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 rounded p-1 text-sm flex items-center text-neutral-900 dark:text-neutral-100 mb-8">
			<div className="flex items-center w-4 mr-4">{props.emoji}</div>
			<div className="w-full callout">{props.children}</div>
		</div>
	);
}

function ProsCard({ title, pros }) {
	return (
		<div className="border border-emerald-200 dark:border-emerald-900 bg-neutral-50 dark:bg-neutral-900 rounded-xl p-6 my-4 w-full">
			<span>{`You might use ${title} if...`}</span>
			<div className="mt-4">
				{pros.map((pro) => (
					<div key={pro} className="flex font-medium items-baseline mb-2">
						<div className="h-4 w-4 mr-2">
							<svg className="h-4 w-4 text-emerald-500" viewBox="0 0 24 24">
								<g
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									strokeLinejoin="round"
								>
									<path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
									<path d="M22 4L12 14.01l-3-3" />
								</g>
							</svg>
						</div>
						<span>{pro}</span>
					</div>
				))}
			</div>
		</div>
	);
}

function ConsCard({ title, cons }) {
	return (
		<div className="border border-red-200 dark:border-red-900 bg-neutral-50 dark:bg-neutral-900 rounded-xl p-6 my-6 w-full">
			<span>{`You might not use ${title} if...`}</span>
			<div className="mt-4">
				{cons.map((con) => (
					<div key={con} className="flex font-medium items-baseline mb-2">
						<div className="h-4 w-4 mr-2">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 20 20"
								fill="currentColor"
								className="h-4 w-4 text-red-500"
							>
								<path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
							</svg>
						</div>
						<span>{con}</span>
					</div>
				))}
			</div>
		</div>
	);
}

function Code({ children, ...props }) {
	if (typeof children !== "string") return <code {...props}>{children}</code>;
	let codeHTML = highlight(children);
	return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />;
}

function createHeading(level) {
	return ({ children }) => {
		let slug = slugify(
			typeof children === "string"
				? children
				: React.Children.toArray(children).join(""),
		);
		return React.createElement(
			`h${level}`,
			{ id: slug },
			[
				React.createElement("a", {
					href: `#${slug}`,
					key: `link-${slug}`,
					className: "anchor",
				}),
			],
			children,
		);
	};
}

let components = {
	h1: createHeading(1),
	h2: createHeading(2),
	h3: createHeading(3),
	h4: createHeading(4),
	h5: createHeading(5),
	h6: createHeading(6),
	Image: RoundedImage,
	Video,
	a: CustomLink,
	Callout,
	ProsCard,
	ConsCard,
	StaticTweet: TweetComponent,
	code: Code,
	pre: CodeBlock,
	Table,
	table: MarkdownTable,
};

export function CustomMDX(props) {
	return (
		<MDXRemote
			{...props}
			components={{ ...components, ...(props.components || {}) }}
			options={{
				...(props.options || {}),
				mdxOptions: {
					...(props.options?.mdxOptions || {}),
					remarkPlugins: [remarkTable],
				},
			}}
		/>
	);
}
