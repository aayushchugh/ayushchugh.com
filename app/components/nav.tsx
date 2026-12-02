"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ISTClock from "./ist-clock";
import Chip from "./chip";
import Mark from "./mark";
import { config } from "../config/config";

export function Navbar() {
	const handlePrint = () => {
		window.print();
	};
	const currentRoute = usePathname();

	return (
		<aside className="mb-10 tracking-tight no-print">
			<div className="lg:sticky lg:top-20">
				<nav
					className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
					id="nav"
					aria-label="Main navigation"
				>
					<div className="flex flex-row flex-wrap items-center">
						<Link href="/" aria-label="Ayush Chugh, home" className="mr-2">
							<Mark size={28} />
						</Link>
						{config.navigation.map(({ path, name }) => {
							const isActive =
								currentRoute === path ||
								(path !== "/" && currentRoute?.startsWith(`${path}/`));
							return (
								<Link
									key={path}
									href={path}
									aria-current={isActive ? "page" : undefined}
									className={`px-2 py-1 text-sm transition-colors hover:text-neutral-900 dark:hover:text-neutral-100 ${
										isActive
											? "font-medium text-neutral-900 dark:text-neutral-100"
											: "text-neutral-500 dark:text-neutral-400"
									}`}
								>
									{name}
								</Link>
							);
						})}
					</div>
					<div className="flex items-center gap-3 flex-wrap">
						<ISTClock />
						{currentRoute === "/resume" && (
							<Chip
								onClick={handlePrint}
								className="flex items-center gap-1.5 whitespace-nowrap"
							>
								print
							</Chip>
						)}
					</div>
				</nav>
			</div>
		</aside>
	);
}
