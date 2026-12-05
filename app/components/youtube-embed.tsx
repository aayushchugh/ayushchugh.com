"use client";

import Image from "next/image";
import { useState } from "react";
import { cx } from "./ui";

/**
 * Click-to-load YouTube player (youtube-nocookie). Shows the CDN poster with a
 * play button until clicked, so nothing loads from YouTube on page view.
 */
export default function YouTubeEmbed({
	id,
	title,
	poster,
	className,
}: {
	id: string;
	title: string;
	poster: string;
	className?: string;
}) {
	const [playing, setPlaying] = useState(false);
	return (
		<figure
			className={cx(
				"overflow-hidden rounded-2xl border border-line bg-surface",
				className,
			)}
		>
			<div className="relative aspect-video">
				{playing ? (
					<iframe
						src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
						title={title}
						allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
						allowFullScreen
						className="absolute inset-0 size-full"
					/>
				) : (
					<button
						type="button"
						onClick={() => setPlaying(true)}
						className="group absolute inset-0 size-full"
						aria-label={`Play video: ${title}`}
					>
						<Image
							src={poster}
							alt=""
							fill
							sizes="(min-width: 1024px) 1232px, 100vw"
							className="object-cover"
							priority
						/>
						<span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
						<span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-black shadow-lg transition-transform duration-300 group-hover:scale-105 md:size-20">
							<svg
								width="22"
								height="22"
								viewBox="0 0 24 24"
								aria-hidden="true"
							>
								<path d="M8 5v14l11-7z" fill="currentColor" />
							</svg>
						</span>
					</button>
				)}
				{!playing && (
					<div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 md:inset-x-7 md:bottom-7">
						<span>
							<span className="hidden font-mono text-label uppercase text-[#a3a3a3] md:block">
								Video demo · YouTube
							</span>
							<span className="block text-[15px] text-white md:mt-2 md:text-title">
								{title}
							</span>
						</span>
						<a
							href={`https://youtu.be/${id}`}
							target="_blank"
							rel="noopener noreferrer"
							className="pointer-events-auto hidden font-mono text-label uppercase text-white transition-opacity hover:opacity-80 lg:inline"
						>
							Watch on YouTube ↗
						</a>
					</div>
				)}
			</div>

		</figure>
	);
}
