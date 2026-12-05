"use client";

import { useState } from "react";
import type { Project } from "../data/projects";
import ProjectCard from "./project-card";
import { Container, cx } from "./ui";

const FILTERS = [
	{ id: "all", label: "All", test: () => true },
	{ id: "client", label: "Client", test: (p: Project) => p.kind === "Client" },
	{
		id: "personal",
		label: "Personal",
		test: (p: Project) => p.kind === "Personal",
	},
	{ id: "tools", label: "Tools", test: (p: Project) => p.area === "Tools" },
] as const;

/** Filter chips (ALL 9 · CLIENT 3 · PERSONAL 6 · TOOLS 3) and the card grid. */
export default function ProjectFilter({ projects }: { projects: Project[] }) {
	const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
	const active = FILTERS.find((f) => f.id === filter) ?? FILTERS[0];
	const shown = projects.filter(active.test);

	return (
		<Container>
			<div
				role="group"
				aria-label="Filter projects"
				className="flex flex-wrap gap-2"
			>
				{FILTERS.map((f) => {
					const count = projects.filter(f.test).length;
					const on = f.id === filter;
					return (
						<button
							key={f.id}
							type="button"
							aria-pressed={on}
							onClick={() => setFilter(f.id)}
							className={cx(
								"rounded-full border px-3 py-1.5 font-mono text-caption uppercase transition-colors duration-150",
								on
									? "border-fg bg-fg text-bg"
									: "border-line text-fg hover:border-muted/60",
							)}
						>
							{f.label}&nbsp;&nbsp;{count}
						</button>
					);
				})}
			</div>
			<div className="mt-10 grid gap-8 md:grid-cols-2">
				{shown.map((p, i) => (
					<div
						key={p.slug}
						className="page-in"
						style={{ animationDelay: `${i * 40}ms` }}
					>
						<ProjectCard project={p} showVideoTag compact priority={i < 2} />
					</div>
				))}
			</div>
		</Container>
	);
}
