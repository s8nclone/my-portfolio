// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: "2025-08-05",
	devtools: { enabled: true },
	runtimeConfig: {
		devToUsername: process.env.DEV_TO_USERNAME || "technvernacular",
		public: {
			devToUsername: process.env.DEV_TO_USERNAME || "technvernacular",
		},
	},
	typescript: {
		strict: true,
		typeCheck: true,
	},
	modules: [
		"@nuxtjs/tailwindcss",
		"@vueuse/nuxt",
		"@nuxtjs/color-mode",
		"@nuxtjs/google-fonts",
		"@nuxt/test-utils/module",
		"@vercel/analytics",
		"@vercel/speed-insights"
	],
	colorMode: {
		classSuffix: "",
	},
	googleFonts: {
		display: "swap",
		families: {
			Inter: [300, 400, 500, 600, 700],
			"JetBrains Mono": [400, 500],
			"Saira Extra Condensed": [800],
			Staatliches: [400],
		},
	},
	css: ["~/assets/css/main.css"],
	app: {
		pageTransition: { name: "page", mode: "out-in" },
		layoutTransition: { name: "layout", mode: "out-in" },
		head: {
			link: [
				{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
				{ rel: "shortcut icon", href: "/favicon.svg" }
			]
		}
	},
	vite: {
		optimizeDeps: {
			include: [
				"@vue/devtools-core",
				"@vue/devtools-kit",
			],
		},
		server: {
			// timeout: 30000
		},
	},
});
