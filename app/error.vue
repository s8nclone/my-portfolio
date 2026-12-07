<template>
	<div
		class="min-h-screen flex items-center justify-center bg-[#DAF1DE] dark:bg-[#051F20] px-6 transition-colors duration-300"
	>
		<div
			class="max-w-lg w-full text-center bg-white dark:bg-gray-800 rounded-3xl p-10 shadow-xl border border-green-100 dark:border-gray-700"
		>
			<p class="text-6xl font-black text-green-700 dark:text-emerald-400 font-mono mb-4">
				{{ error?.statusCode || 404 }}
			</p>
			<h1 class="text-2xl md:text-3xl font-bold text-primary dark:text-green-200 mb-3">
				{{ error?.statusCode === 404 ? "Page Not Found" : "Something Went Wrong" }}
			</h1>
			<p class="text-green-700 dark:text-green-300 text-sm md:text-base mb-8">
				{{ error?.statusMessage || "The page you are looking for doesn't exist or has been moved." }}
			</p>
			<button type="button" class="btn-primary" @click="handleError">
				Back to Home
			</button>
		</div>
	</div>
</template>

<script setup lang="ts">
	import type { NuxtError } from "#app";

	defineProps<{
		error: NuxtError;
	}>();

	const handleError = () => clearError({ redirect: "/" });
</script>
