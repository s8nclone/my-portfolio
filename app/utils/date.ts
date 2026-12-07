export function formatDate(isoString?: string): string {
	if (!isoString) return "";
	return new Date(isoString).toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
	});
}
