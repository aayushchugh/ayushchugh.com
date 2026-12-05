"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "./ui";

const GAP = 24;
const RADIUS = 1.25;
const REACH = 120;
const LEAN = 3;

/**
 * Motion spec M2, "Living dot field": dots every 24 px; those within 120 px of
 * the cursor brighten and lean up to 3 px toward it, then spring back.
 * Canvas, paused off-screen. Touch devices and reduced motion get the static
 * CSS grid underneath and no canvas.
 */
export default function DotField({
	className,
	live = false,
}: { className?: string; live?: boolean }) {
	const ref = useRef<HTMLCanvasElement>(null);
	const [running, setRunning] = useState(false);

	useEffect(() => {
		const canvas = ref.current;
		if (!live || !canvas) return;
		const fine = window.matchMedia(
			"(hover: hover) and (pointer: fine)",
		).matches;
		const reduced = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (!fine || reduced) return;

		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		setRunning(true);

		let w = 0;
		let h = 0;
		let dpr = 1;
		let raf = 0;
		let visible = true;
		const mouse = { x: -9999, y: -9999 };
		// Per-dot offset with velocity, for the spring back.
		let dots: {
			x: number;
			y: number;
			ox: number;
			oy: number;
			vx: number;
			vy: number;
			glow: number;
		}[] = [];

		const color = () =>
			getComputedStyle(document.documentElement)
				.getPropertyValue("--color-mark-ring")
				.trim();
		const strong = () =>
			getComputedStyle(document.documentElement)
				.getPropertyValue("--color-muted")
				.trim();
		let base = color();
		let hot = strong();

		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = rect.width;
			h = rect.height;
			canvas.width = Math.round(w * dpr);
			canvas.height = Math.round(h * dpr);
			dots = [];
			for (let y = GAP / 2; y < h; y += GAP) {
				for (let x = GAP / 2; x < w; x += GAP)
					dots.push({ x, y, ox: 0, oy: 0, vx: 0, vy: 0, glow: 0 });
			}
		};

		const frame = () => {
			raf = 0;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, w, h);
			let moving = false;
			for (const d of dots) {
				const dx = mouse.x - d.x;
				const dy = mouse.y - d.y;
				const dist = Math.hypot(dx, dy);
				let tx = 0;
				let ty = 0;
				let tg = 0;
				if (dist < REACH) {
					const f = 1 - dist / REACH;
					tx = (dx / (dist || 1)) * LEAN * f;
					ty = (dy / (dist || 1)) * LEAN * f;
					tg = f;
				}
				// Spring (stiffness 400, damping 30 at ~60 fps, simplified).
				d.vx = (d.vx + (tx - d.ox) * 0.11) * 0.6;
				d.vy = (d.vy + (ty - d.oy) * 0.11) * 0.6;
				d.ox += d.vx;
				d.oy += d.vy;
				d.glow += (tg - d.glow) * 0.2;
				if (Math.abs(d.vx) + Math.abs(d.vy) + Math.abs(tg - d.glow) > 0.01)
					moving = true;
				ctx.fillStyle =
					d.glow > 0.02
						? `rgb(${hot} / ${0.25 + d.glow * 0.75})`
						: `rgb(${base})`;
				ctx.beginPath();
				ctx.arc(d.x + d.ox, d.y + d.oy, RADIUS + d.glow * 0.5, 0, Math.PI * 2);
				ctx.fill();
			}
			if (moving && visible) raf = requestAnimationFrame(frame);
		};
		const kick = () => {
			if (!raf && visible) raf = requestAnimationFrame(frame);
		};

		const onMove = (e: PointerEvent) => {
			const rect = canvas.getBoundingClientRect();
			mouse.x = e.clientX - rect.left;
			mouse.y = e.clientY - rect.top;
			kick();
		};
		const onLeave = () => {
			mouse.x = mouse.y = -9999;
			kick();
		};

		const io = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			if (visible) kick();
		});
		io.observe(canvas);
		const ro = new ResizeObserver(() => {
			resize();
			kick();
		});
		ro.observe(canvas);
		const mo = new MutationObserver(() => {
			base = color();
			hot = strong();
			kick();
		});
		mo.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class"],
		});
		window.addEventListener("pointermove", onMove, { passive: true });
		document.documentElement.addEventListener("pointerleave", onLeave);
		resize();
		kick();

		return () => {
			cancelAnimationFrame(raf);
			io.disconnect();
			ro.disconnect();
			mo.disconnect();
			window.removeEventListener("pointermove", onMove);
			document.documentElement.removeEventListener("pointerleave", onLeave);
		};
	}, [live]);

	return (
		<div
			aria-hidden="true"
			className={cx("pointer-events-none absolute inset-0 -z-10", className)}
		>
			{!running && <div className="dot-field absolute inset-0" />}
			{live && <canvas ref={ref} className="absolute inset-0 size-full" />}
		</div>
	);
}
