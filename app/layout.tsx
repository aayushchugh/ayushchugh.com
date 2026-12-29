import "./global.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Navbar } from "./components/nav";
import CommandMenu from "./components/command-menu";
import SectionTracker from "./components/section-tracker";
import { Toaster } from "./components/toast";
import { themeScript } from "./components/theme-script";
import { getSortedBlogPosts } from "./db/blog";
import { projects } from "./data/projects";
import { GoogleAnalytics } from "@next/third-parties/google";

import Footer from "./components/footer";

export const metadata: Metadata = {
	metadataBase: new URL("https://ayushchugh.com"),
	title: {
		default: "Ayush Chugh · Software Engineer and Team Lead, India",
		template: "%s · Ayush Chugh",
	},
	description:
		"Ayush Chugh is a Software Engineer from India specializing in React, Next.js, TypeScript & Node.js. Explore projects, blog posts, and professional experience.",
	openGraph: {
		title: "Ayush Chugh · Software Engineer and Team Lead, India",
		description:
			"Software Engineer from India specializing in React, Next.js, TypeScript & Node.js. Explore projects, blog posts, and professional experience.",
		url: "https://ayushchugh.com",
		siteName: "Ayush Chugh's Portfolio",
		locale: "en_US",
		type: "website",
		images: [
			{
				url: "https://cdn.ayushchugh.com/portfolio/og/default.png",
				width: 1200,
				height: 630,
				alt: "Ayush Chugh - Software Engineer Portfolio",
			},
		],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	twitter: {
		title: "Ayush Chugh · Software Engineer and Team Lead, India",
		card: "summary_large_image",
		creator: "@aayushchugh",
		site: "@aayushchugh",
		description:
			"Software Engineer from India specializing in React, Next.js, TypeScript & Node.js. Explore projects, blog posts, and professional experience.",
		images: ["https://cdn.ayushchugh.com/portfolio/og/default.png"],
	},
	icons: {
		// Safari ignores media queries on <link rel="icon"> and picks the first
		// icon, so keep an ungated light PNG/ICO fallback first. Theme switching
		// for Chrome/Firefox comes from favicon.svg (prefers-color-scheme inside).
		icon: [
			{
				url: "/favicon/favicon.ico",
				sizes: "48x48",
			},
			{
				url: "/favicon/favicon-96x96.png",
				sizes: "96x96",
				type: "image/png",
			},
			{
				url: "/favicon/favicon.svg",
				type: "image/svg+xml",
			},
		],
		shortcut: "/favicon/favicon.ico",
		apple: [
			{
				url: "/favicon/apple-touch-icon.png",
				sizes: "180x180",
				type: "image/png",
			},
		],
	},
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#ffffff" },
		{ media: "(prefers-color-scheme: dark)", color: "#111010" },
	],
};

export default function RootLayout({
	children,
}: {
	children: ReactNode;
}) {
	const posts = getSortedBlogPosts().map((p) => ({
		title: p.metadata.title,
		href: `/blog/${p.slug}`,
	}));
	const projectItems = projects.map((p) => ({
		title: p.name,
		href: `/projects/${p.slug}`,
	}));

	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={`${GeistSans.variable} ${GeistMono.variable}`}
		>
			<head>
				{/* Sets the theme class before paint. */}
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
				<link rel="describedby" href="/llms.txt" />
				{/* Here, not in metadata: a page's own alternates would replace it. */}
				<link
					rel="alternate"
					type="application/rss+xml"
					title="Ayush Chugh's Blog"
					href="https://ayushchugh.com/rss"
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "WebSite",
							name: "Ayush Chugh",
							url: "https://ayushchugh.com",
							description:
								"Software Engineer from India specializing in React, Next.js, TypeScript & Node.js.",
							author: {
								"@type": "Person",
								name: "Ayush Chugh",
								url: "https://ayushchugh.com",
							},
						}),
					}}
				/>
			</head>
			<body className="flex min-h-screen flex-col bg-bg font-sans text-fg antialiased">
				<a
					href="#main-content"
					className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
				>
					Skip to main content
				</a>
				<Navbar />
				<main id="main-content" className="flex-1">
					{children}
				</main>
				<Footer />
				<CommandMenu posts={posts} projects={projectItems} />
				<SectionTracker />
				<Toaster />
			</body>
			{process.env.GOOGLE_ANALYTICS_ID &&
				process.env.NODE_ENV === "production" && (
					<GoogleAnalytics gaId={process.env.GOOGLE_ANALYTICS_ID} />
				)}
		</html>
	);
}
