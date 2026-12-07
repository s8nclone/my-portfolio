interface RawComment {
    body_html?: string;
    children?: RawComment[];
    [key: string]: unknown;
}

function sanitizeCommentTree(comments: RawComment[]): RawComment[] {
    return comments.map((comment) => ({
        ...comment,
        body_html: typeof comment.body_html === "string"
            ? sanitizeDevToHtml(comment.body_html)
            : "",
        children: Array.isArray(comment.children)
            ? sanitizeCommentTree(comment.children)
            : undefined,
    }));
}

export default defineEventHandler(async (event) => {
    enforceRateLimit(event, { key: "article-comments", limit: 30, windowMs: 60_000 });

    const articleId = getRouterParam(event, "id");

    if (!articleId || !/^\d+$/.test(articleId)) {
        throw createError({
            statusCode: 400,
            statusMessage: "Valid numeric article ID is required",
        });
    }

    try {
        const comments = await $fetch<RawComment[]>(
            `https://dev.to/api/comments?a_id=${encodeURIComponent(articleId)}`
        );
        setHeader(event, "Cache-Control", "public, max-age=180, s-maxage=300, stale-while-revalidate=1800");
        return Array.isArray(comments) ? sanitizeCommentTree(comments) : [];
    } catch (error: any) {
        const statusCode = error?.statusCode || error?.response?.status || 500;
        throw createError({
            statusCode,
            statusMessage: "Failed to fetch comments from dev.to",
        });
    }
});
