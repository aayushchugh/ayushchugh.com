import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

/**
 * Tokens from the Figma Design System page (Color, Spacing & radius, Layout,
 * Motion collections). Colours are CSS variables set in global.css so the
 * whole site flips between Light and Dark by toggling the `dark` class.
 */
export default {
	darkMode: "class",
	content: ["./app/**/*.{ts,tsx}", "./content/**/*.mdx", "./public/**/*.svg"],
	theme: {
		extend: {
			colors: {
				accent: "#47A3F3",
				ink: "#111010",
				bg: "rgb(var(--color-background) / <alpha-value>)",
				fg: "rgb(var(--color-text) / <alpha-value>)",
				muted: "rgb(var(--color-muted) / <alpha-value>)",
				line: "rgb(var(--color-border) / <alpha-value>)",
				surface: "rgb(var(--color-surface) / <alpha-value>)",
				ring: "rgb(var(--color-mark-ring) / <alpha-value>)",
			},
			fontFamily: {
				sans: ["var(--font-geist-sans)"],
				mono: ["var(--font-geist-mono)"],
			},
			fontSize: {
				// brand/* text styles. Display and headline step down at tablet and mobile.
				display: ["clamp(3.25rem, 1.6rem + 6.4vw, 6rem)", { lineHeight: "1", letterSpacing: "-0.035em", fontWeight: "600" }],
				headline: ["clamp(1.75rem, 1.3rem + 1.6vw, 2.5rem)", { lineHeight: "1.2", letterSpacing: "-0.03em", fontWeight: "600" }],
				title: ["1.5rem", { lineHeight: "1.3", letterSpacing: "-0.01em", fontWeight: "500" }],
				body: ["1.125rem", { lineHeight: "1.5" }],
				"body-sm": ["0.9375rem", { lineHeight: "1.5" }],
				label: ["0.875rem", { lineHeight: "1.4", letterSpacing: "0.04em" }],
				caption: ["0.75rem", { lineHeight: "1", letterSpacing: "0.04em" }],
			},
			maxWidth: {
				site: "1440px",
				content: "1232px",
			},
			transitionTimingFunction: {
				out: "cubic-bezier(0.22, 1, 0.36, 1)",
			},
			typography: {
				quoteless: {
					css: {
						"blockquote p:first-of-type::before": { content: "none" },
						"blockquote p:first-of-type::after": { content: "none" },
					},
				},
			},
		},
	},
	future: {
		hoverOnlyWhenSupported: true,
	},
	plugins: [typography],
} satisfies Config;
