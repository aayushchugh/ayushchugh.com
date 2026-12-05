export const openCommandMenu = () =>
	window.dispatchEvent(new Event("open-command-menu"));

export function isActivePath(current: string | null, path: string) {
	if (!current) return false;
	if (path === "/") return current === "/";
	return current === path || current.startsWith(`${path}/`);
}
