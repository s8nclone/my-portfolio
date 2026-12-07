<template>
	<div>
		<div ref="flairRef" class="flair flair--3"></div>
		<slot />
	</div>
</template>

<script setup lang="ts">
	import { ref, onMounted, onUnmounted } from "vue";
	import { gsap } from "gsap";

	const flairRef = ref<HTMLElement | null>(null);
	let handleMouseMove: ((e: MouseEvent) => void) | null = null;

	onMounted(() => {
		if (!flairRef.value) return;
		if (
			window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
			!window.matchMedia("(pointer: fine)").matches
		) {
			return;
		}

		gsap.set(flairRef.value, { xPercent: -50, yPercent: -50, opacity: 0 });

		const xTo = gsap.quickTo(flairRef.value, "x", {
			duration: 0.6,
			ease: "power3",
		});
		const yTo = gsap.quickTo(flairRef.value, "y", {
			duration: 0.6,
			ease: "power3",
		});

		let revealed = false;
		handleMouseMove = (e: MouseEvent) => {
			if (!revealed && flairRef.value) {
				revealed = true;
				gsap.set(flairRef.value, { x: e.clientX, y: e.clientY });
				gsap.to(flairRef.value, { opacity: 1, duration: 0.25 });
			}
			xTo(e.clientX);
			yTo(e.clientY);
		};

		window.addEventListener("mousemove", handleMouseMove, { passive: true });
	});

	onUnmounted(() => {
		if (handleMouseMove) {
			window.removeEventListener("mousemove", handleMouseMove);
			handleMouseMove = null;
		}
	});
</script>

<style scoped>
	.flair {
		width: 40px;
		height: 40px;
		position: fixed;
		top: 0;
		left: 0;
		opacity: 0;
		pointer-events: none;
		z-index: 9999;
		border-radius: 50%;
        @apply bg-green-200;
		mix-blend-mode: difference;
		will-change: transform;

        /* Hide on touch/mobile or reduced motion */
        @media (max-width: 768px), (pointer: coarse), (prefers-reduced-motion: reduce) {
            display: none;
        }
	}
</style>
