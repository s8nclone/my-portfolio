/**
 * Lightweight server-side HTML sanitizer for third-party DEV.to article/comment bodies.
 * Strips dangerous tags, inline event handlers, and executable URI schemes.
 */
export function sanitizeDevToHtml(html: string): string {
	if (!html || typeof html !== "string") return "";

	let clean = html;

	// Remove dangerous paired tags and their inner content
	clean = clean.replace(
		/<\s*(script|iframe|object|embed|form|style|meta|link|base|applet|svg\s[^>]*onload)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi,
		"",
	);

	// Remove self-closing or unclosed dangerous tags
	clean = clean.replace(
		/<\s*(script|iframe|object|embed|form|style|meta|link|base|applet)\b[^>]*\/?>/gi,
		"",
	);

	// Remove inline event handler attributes (onload=, onclick=, onerror=, etc.)
	clean = clean.replace(
		/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,
		"",
	);

	// Neutralize javascript:, vbscript:, and data:text/html URIs in href/src/action/xlink:href
	clean = clean.replace(
		/(\s(?:href|src|action|xlink:href)\s*=\s*)(?:"\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^"]*"|'\s*(?:javascript|vbscript|data\s*:\s*text\/html)[^']*'|(?:javascript|vbscript):[^\s>]*)/gi,
		'$1"#"',
	);

	return clean;
}
