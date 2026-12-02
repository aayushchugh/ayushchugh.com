import type { FC } from "react";

// The round C and A mark from the brand kit. favicon.svg switches between
// the light and dark versions with prefers-color-scheme.
const Mark: FC<{ size?: number; className?: string }> = ({
	size = 28,
	className = "",
}) => {
	return (
		<img
			src="/favicon/favicon.svg"
			width={size}
			height={size}
			alt=""
			aria-hidden="true"
			className={className}
		/>
	);
};

export default Mark;
