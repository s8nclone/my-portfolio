export default defineEventHandler(async (event) => {
    enforceRateLimit(event, { key: "article-slug", limit: 30, windowMs: 60_000 });

    const slug = getRouterParam(event, "slug");
    const config = useRuntimeConfig(event);
    const username = config.devToUsername || "technvernacular";

    if (!slug) {
        throw createError({
            statusCode: 400,
            statusMessage: "Article slug is required",
        });
    }

    try {
        const article = await $fetch<Record<string, any>>(
            `https://dev.to/api/articles/${encodeURIComponent(username)}/${encodeURIComponent(slug)}`
        );
        if (article && typeof article.body_html === "string") {
            article.body_html = sanitizeDevToHtml(article.body_html);
        }
        setHeader(event, "Cache-Control", "public, max-age=300, s-maxage=600, stale-while-revalidate=3600");
        return article;
    } catch (error: any) {
        const statusCode = error?.statusCode || error?.response?.status || 500;
        throw createError({
            statusCode,
            statusMessage: statusCode === 404 ? "Article not found on dev.to" : "Failed to fetch article from dev.to",
        });
    }
});
