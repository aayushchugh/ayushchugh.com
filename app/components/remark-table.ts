import { gfmTable } from "micromark-extension-gfm-table";
import {
	gfmTableFromMarkdown,
	gfmTableToMarkdown,
} from "mdast-util-gfm-table";

// Adds only GitHub-style tables to MDX, without the rest of GFM
// (no autolinked emails or URLs, no ~strikethrough~), so older posts render as before.
export default function remarkTable() {
	const data = this.data();
	const add = (field: string, value: unknown) => {
		if (Array.isArray(data[field])) data[field].push(value);
		else data[field] = [value];
	};
	add("micromarkExtensions", gfmTable);
	add("fromMarkdownExtensions", gfmTableFromMarkdown);
	add("toMarkdownExtensions", gfmTableToMarkdown());
}
