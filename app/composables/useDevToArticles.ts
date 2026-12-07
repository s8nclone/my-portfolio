import type { DevToArticle, DevToArticleDetail, DevToComment } from "~/types";

/**
 * Fetch all DEV.to articles with SSR support via Nuxt useAsyncData.
 */
export const useDevToArticles = (_username?: string) => {
	const { data, status, error: fetchError, refresh } = useAsyncData<DevToArticle[]>(
		"devto-articles-all",
		() => $fetch<DevToArticle[]>("/api/articles"),
		{
			default: () => [],
		},
	);

	const articles = computed(() => data.value ?? []);
	const loading = computed(() => status.value === "pending" || status.value === "idle");
	const error = computed(() =>
		fetchError.value ? "Failed to load articles from dev.to" : null,
	);

	return {
		articles: readonly(articles),
		loading: readonly(loading),
		error: readonly(error),
		refresh: () => refresh(),
	};
};

/**
 * Fetch recent DEV.to articles (SSR-friendly).
 */
export const useRecentDevToArticles = (_username?: string, limit = 3) => {
	const { data, status, error: fetchError, refresh } = useAsyncData<DevToArticle[]>(
		`devto-articles-recent-${limit}`,
		async () => {
			const all = await $fetch<DevToArticle[]>("/api/articles");
			return Array.isArray(all) ? all.slice(0, limit) : [];
		},
		{
			default: () => [],
		},
	);

	const articles = computed(() => data.value ?? []);
	const loading = computed(() => status.value === "pending" || status.value === "idle");
	const error = computed(() =>
		fetchError.value ? "Failed to load recent articles" : null,
	);

	return {
		articles: readonly(articles),
		loading: readonly(loading),
		error: readonly(error),
		refresh: () => refresh(),
	};
};

/**
 * Fetch a single DEV.to article by slug with SSR support (ensures OG/Twitter meta tags render on SSR).
 */
export const useDevToArticle = (slug: string, _username?: string) => {
	const { data, status, error: fetchError, refresh } = useAsyncData<DevToArticleDetail | null>(
		`devto-article-${slug}`,
		() => {
			if (!slug) return Promise.resolve(null);
			return $fetch<DevToArticleDetail>(`/api/articles/${encodeURIComponent(slug)}`);
		},
		{
			default: () => null,
		},
	);

	const article = computed(() => data.value ?? null);
	const loading = computed(() => status.value === "pending" || status.value === "idle");
	const error = computed(() => {
		if (!fetchError.value) return null;
		const statusCode = (fetchError.value as any)?.statusCode;
		return statusCode === 404
			? "Article not found"
			: "Failed to load article from DEV.to";
	});

	return {
		article: readonly(article),
		loading: readonly(loading),
		error: readonly(error),
		refresh: () => refresh(),
	};
};

/**
 * Fetch comments for an article by numeric articleId (client-side lazy load once articleId is available).
 */
export const useDevToComments = (articleId: MaybeRef<number | undefined | null>) => {
	const comments = ref<DevToComment[]>([]);
	const loading = ref(false);
	const error = ref<string | null>(null);

	const fetchComments = async () => {
		const id = unref(articleId);
		if (!id) return;

		loading.value = true;
		error.value = null;

		try {
			const data = await $fetch<DevToComment[]>(`/api/articles/${id}/comments`);
			comments.value = Array.isArray(data) ? data : [];
		} catch (err) {
			console.error(`Failed to fetch comments for article ${id}:`, err);
			error.value = "Failed to load comments from DEV.to";
		} finally {
			loading.value = false;
		}
	};

	watch(
		() => unref(articleId),
		(newId) => {
			if (newId && import.meta.client) {
				fetchComments();
			}
		},
		{ immediate: true },
	);

	return {
		comments: readonly(comments),
		loading: readonly(loading),
		error: readonly(error),
		refresh: () => fetchComments(),
	};
};
