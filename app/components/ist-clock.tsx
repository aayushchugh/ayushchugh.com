"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", {
	timeZone: "Asia/Kolkata",
	hour: "2-digit",
	minute: "2-digit",
	hour12: false,
});

/** "IST 15:01" in the nav. */
export default function ISTClock({ className }: { className?: string }) {
	const [time, setTime] = useState("");
	useEffect(() => {
		const tick = () => setTime(fmt.format(new Date()));
		tick();
		const id = setInterval(tick, 15_000);
		return () => clearInterval(id);
	}, []);
	return (
		<span
			className={className}
			aria-label={time ? `Ayush's local time, ${time} IST` : undefined}
		>
			IST <span className="tabular-nums">{time || "--:--"}</span>
		</span>
	);
}
