export default defineEventHandler(async (event) => {
    enforceRateLimit(event, { key: "articles", limit: 30, windowMs: 60_000 });

    const config = useRuntimeConfig(event);
    const username = config.devToUsername || "technvernacular";

    try {
        const articles = await $fetch(
            `https://dev.to/api/articles?username=${encodeURIComponent(username)}&per_page=100`
        );
        setHeader(event, "Cache-Control", "public, max-age=300, s-maxage=600, stale-while-revalidate=3600");
        return articles;
    } catch {
        throw createError({
            statusCode: 500,
            statusMessage: "Failed to fetch articles from dev.to",
        });
    }
});
