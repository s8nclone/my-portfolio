<template>
	<div ref="containerRef" class="dot-field-container" v-bind="$attrs">
		<canvas
			ref="canvasRef"
			style="position: absolute; inset: 0; width: 100%; height: 100%;"
		/>
		<svg
			ref="svgRef"
			style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;"
		>
			<defs>
				<radialGradient :id="glowId">
					<stop offset="0%" :stop-color="glowColor" />
					<stop offset="100%" stop-color="transparent" />
				</radialGradient>
			</defs>
			<circle
				ref="glowRef"
				cx="-9999"
				cy="-9999"
				:r="glowRadius"
				:fill="`url(#${glowId})`"
				style="opacity: 0; will-change: opacity; transition: opacity 0.15s ease-out;"
			/>
		</svg>
	</div>
</template>

<script setup lang="ts">
	import { ref, onMounted, onUnmounted, watch, useId } from "vue";

	interface Dot {
		ax: number;
		ay: number;
		sx: number;
		sy: number;
		vx: number;
		vy: number;
		x: number;
		y: number;
	}

	interface DotFieldProps {
		dotRadius?: number;
		dotSpacing?: number;
		cursorRadius?: number;
		cursorForce?: number;
		bulgeOnly?: boolean;
		bulgeStrength?: number;
		glowRadius?: number;
		sparkle?: boolean;
		waveAmplitude?: number;
		gradientFrom?: string;
		gradientTo?: string;
		glowColor?: string;
	}

	const props = withDefaults(defineProps<DotFieldProps>(), {
		dotRadius: 2.0,
		dotSpacing: 16,
		cursorRadius: 500,
		cursorForce: 0.1,
		bulgeOnly: true,
		bulgeStrength: 67,
		glowRadius: 160,
		sparkle: false,
		waveAmplitude: 0,
		gradientFrom: "rgba(16, 185, 129, 0.65)", // Styled to green matching the theme, more visible
		gradientTo: "rgba(4, 120, 87, 0.45)",
		glowColor: "#052e16", // Deep green glow matching theme
	});

	const containerRef = ref<HTMLDivElement | null>(null);
	const canvasRef = ref<HTMLCanvasElement | null>(null);
	const svgRef = ref<SVGSVGElement | null>(null);
	const glowRef = ref<SVGCircleElement | null>(null);

	const glowId = `dot-field-glow-${useId()}`;

	let dots: Dot[] = [];
	const mouse = { x: -9999, y: -9999, prevX: -9999, prevY: -9999, speed: 0 };
	let rafId: number | null = null;
	let cachedCtx: CanvasRenderingContext2D | null = null;
	let cachedGrad: CanvasGradient | null = null;
	const size = { w: 0, h: 0 };
	let glowOpacity = 0;
	let engagement = 0;
	let speedInterval: ReturnType<typeof setInterval> | null = null;
	let resizeTimer: ReturnType<typeof setTimeout> | null = null;
	let visibilityObserver: IntersectionObserver | null = null;
	let isVisible = true;
	let prefersReducedMotion = false;

	const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
	const TWO_PI = Math.PI * 2;

	const rebuildGradient = () => {
		if (!cachedCtx || size.w <= 0 || size.h <= 0) return;
		const grad = cachedCtx.createLinearGradient(0, 0, size.w, size.h);
		grad.addColorStop(0, props.gradientFrom);
		grad.addColorStop(1, props.gradientTo);
		cachedGrad = grad;
	};

	const drawStaticDots = () => {
		if (!cachedCtx || size.w <= 0 || size.h <= 0) return;
		cachedCtx.clearRect(0, 0, size.w, size.h);
		if (cachedGrad) cachedCtx.fillStyle = cachedGrad;
		const rad = props.dotRadius / 2;
		cachedCtx.beginPath();
		for (let i = 0; i < dots.length; i++) {
			const d = dots[i];
			if (!d) continue;
			cachedCtx.moveTo(d.ax + rad, d.ay);
			cachedCtx.arc(d.ax, d.ay, rad, 0, TWO_PI);
		}
		cachedCtx.fill();
	};

	const resize = () => {
		if (resizeTimer) clearTimeout(resizeTimer);
		resizeTimer = setTimeout(doResize, 100);
	};

	const doResize = () => {
		const canvas = canvasRef.value;
		if (!canvas || !canvas.parentElement) return;
		cachedCtx = canvas.getContext("2d", { alpha: true });
		if (!cachedCtx) return;

		const rect = canvas.parentElement.getBoundingClientRect();
		const w = rect.width;
		const h = rect.height;

		canvas.width = w * dpr;
		canvas.height = h * dpr;
		canvas.style.width = `${w}px`;
		canvas.style.height = `${h}px`;
		cachedCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

		size.w = w;
		size.h = h;

		rebuildGradient();
		buildDots(w, h);
		drawStaticDots();
	};

	const buildDots = (w: number, h: number) => {
		const step = props.dotRadius + props.dotSpacing;
		const cols = Math.floor(w / step);
		const rows = Math.floor(h / step);
		const padX = (w % step) / 2;
		const padY = (h % step) / 2;
		const newDots: Dot[] = new Array(rows * cols);
		let idx = 0;

		for (let row = 0; row < rows; row++) {
			for (let col = 0; col < cols; col++) {
				const ax = padX + col * step + step / 2;
				const ay = padY + row * step + step / 2;
				newDots[idx++] = { ax, ay, sx: ax, sy: ay, vx: 0, vy: 0, x: ax, y: ay };
			}
		}
		dots = newDots;
	};

	const onMouseMove = (e: MouseEvent) => {
		if (!isVisible || prefersReducedMotion) return;
		const canvas = canvasRef.value;
		if (!canvas) return;
		const rect = canvas.getBoundingClientRect();
		mouse.x = e.clientX - rect.left;
		mouse.y = e.clientY - rect.top;

		// Only wake the loop if cursor is near or inside the canvas bounds
		const pad = props.cursorRadius;
		if (
			mouse.x >= -pad &&
			mouse.x <= size.w + pad &&
			mouse.y >= -pad &&
			mouse.y <= size.h + pad
		) {
			startLoop();
		}
	};

	const updateMouseSpeed = () => {
		const dx = mouse.prevX - mouse.x;
		const dy = mouse.prevY - mouse.y;
		const dist = Math.sqrt(dx * dx + dy * dy);
		mouse.speed += (dist - mouse.speed) * 0.5;
		if (mouse.speed < 0.001) mouse.speed = 0;
		mouse.prevX = mouse.x;
		mouse.prevY = mouse.y;
	};

	let frameCount = 0;

	const tick = () => {
		frameCount++;
		const ctx = cachedCtx;
		if (!ctx) {
			rafId = null;
			return;
		}

		const { w, h } = size;
		const t = frameCount * 0.02;

		const targetEngagement = Math.min(mouse.speed / 5, 1);
		engagement += (targetEngagement - engagement) * 0.06;
		if (engagement < 0.001) engagement = 0;

		glowOpacity += (engagement - glowOpacity) * 0.08;
		if (glowOpacity < 0.001) glowOpacity = 0;

		const glowEl = glowRef.value;
		if (glowEl) {
			glowEl.setAttribute("cx", String(mouse.x));
			glowEl.setAttribute("cy", String(mouse.y));
			glowEl.style.opacity = String(glowOpacity);
		}

		ctx.clearRect(0, 0, w, h);
		if (cachedGrad) ctx.fillStyle = cachedGrad;

		const cr = props.cursorRadius;
		const crSq = cr * cr;
		const rad = props.dotRadius / 2;
		const isBulge = props.bulgeOnly;
		const len = dots.length;
		let anyMoving = false;

		ctx.beginPath();

		for (let i = 0; i < len; i++) {
			const d = dots[i];
			if (!d) continue;
			const dx = mouse.x - d.ax;
			const dy = mouse.y - d.ay;
			const distSq = dx * dx + dy * dy;

			if (distSq < crSq && engagement > 0.01) {
				const dist = Math.sqrt(distSq);
				if (isBulge) {
					const tFactor = 1 - dist / cr;
					const push = tFactor * tFactor * props.bulgeStrength * engagement;
					const angle = Math.atan2(dy, dx);
					d.sx += (d.ax - Math.cos(angle) * push - d.sx) * 0.15;
					d.sy += (d.ay - Math.sin(angle) * push - d.sy) * 0.15;
				} else {
					const angle = Math.atan2(dy, dx);
					const move = (500 / (dist || 1)) * (mouse.speed * props.cursorForce);
					d.vx += Math.cos(angle) * -move;
					d.vy += Math.sin(angle) * -move;
				}
				anyMoving = true;
			} else if (isBulge) {
				const diffX = d.ax - d.sx;
				const diffY = d.ay - d.sy;
				if (Math.abs(diffX) > 0.05 || Math.abs(diffY) > 0.05) {
					d.sx += diffX * 0.1;
					d.sy += diffY * 0.1;
					anyMoving = true;
				} else {
					d.sx = d.ax;
					d.sy = d.ay;
				}
			}

			if (!isBulge) {
				d.vx *= 0.9;
				d.vy *= 0.9;
				d.x = d.ax + d.vx;
				d.y = d.ay + d.vy;
				d.sx += (d.x - d.sx) * 0.1;
				d.sy += (d.y - d.sy) * 0.1;
				if (Math.abs(d.sx - d.ax) > 0.05 || Math.abs(d.sy - d.ay) > 0.05) {
					anyMoving = true;
				}
			}

			let drawX = d.sx;
			let drawY = d.sy;
			if (props.waveAmplitude > 0) {
				drawY += Math.sin(d.ax * 0.03 + t) * props.waveAmplitude;
				drawX += Math.cos(d.ay * 0.03 + t * 0.7) * props.waveAmplitude * 0.5;
			}

			if (props.sparkle) {
				const hash = ((i * 2654435761) ^ (frameCount >> 3)) >>> 0;
				if ((hash % 100) < 3) {
					ctx.moveTo(drawX + rad * 1.8, drawY);
					ctx.arc(drawX, drawY, rad * 1.8, 0, TWO_PI);
				} else {
					ctx.moveTo(drawX + rad, drawY);
					ctx.arc(drawX, drawY, rad, 0, TWO_PI);
				}
			} else {
				ctx.moveTo(drawX + rad, drawY);
				ctx.arc(drawX, drawY, rad, 0, TWO_PI);
			}
		}

		ctx.fill();

		const needsContinuous = props.waveAmplitude > 0 || props.sparkle;
		const stillActive =
			needsContinuous ||
			anyMoving ||
			engagement > 0.001 ||
			glowOpacity > 0.001 ||
			mouse.speed > 0.001;

		if (isVisible && stillActive && !prefersReducedMotion) {
			rafId = requestAnimationFrame(tick);
		} else {
			stopLoop();
		}
	};

	const startLoop = () => {
		if (prefersReducedMotion) return;
		if (!rafId) {
			rafId = requestAnimationFrame(tick);
		}
		if (!speedInterval) {
			speedInterval = setInterval(updateMouseSpeed, 20);
		}
	};

	const stopLoop = () => {
		if (rafId) {
			cancelAnimationFrame(rafId);
			rafId = null;
		}
		if (speedInterval) {
			clearInterval(speedInterval);
			speedInterval = null;
		}
		mouse.speed = 0;
	};

	onMounted(() => {
		if (typeof window !== "undefined") {
			prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		}
		doResize();
		window.addEventListener("resize", resize);
		window.addEventListener("mousemove", onMouseMove, { passive: true });

		if ((props.waveAmplitude > 0 || props.sparkle) && !prefersReducedMotion) {
			startLoop();
		}

		if (typeof window !== "undefined" && "IntersectionObserver" in window && containerRef.value) {
			visibilityObserver = new IntersectionObserver(
				(entries) => {
					const entry = entries[0];
					if (!entry) return;
					isVisible = entry.isIntersecting;
					if (isVisible) {
						if ((props.waveAmplitude > 0 || props.sparkle) && !prefersReducedMotion) {
							startLoop();
						}
					} else {
						stopLoop();
					}
				},
				{ threshold: 0 }
			);
			visibilityObserver.observe(containerRef.value);
		}
	});

	onUnmounted(() => {
		stopLoop();
		visibilityObserver?.disconnect();
		if (resizeTimer) clearTimeout(resizeTimer);
		window.removeEventListener("resize", resize);
		window.removeEventListener("mousemove", onMouseMove);
	});

	watch([() => props.dotRadius, () => props.dotSpacing], () => {
		const { w, h } = size;
		if (w > 0 && h > 0) {
			buildDots(w, h);
			drawStaticDots();
		}
	});

	watch([() => props.gradientFrom, () => props.gradientTo], () => {
		rebuildGradient();
		drawStaticDots();
	});
</script>

<style scoped>
	.dot-field-container {
		position: relative;
		width: 100%;
		height: 100%;
	}
</style>
