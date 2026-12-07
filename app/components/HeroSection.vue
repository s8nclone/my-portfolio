<template>
    <section ref="heroRef" class="hero-section min-h-screen flex items-center relative px-4 md:px-10 overflow-x-hidden rounded-b-[4rem]">
        <!-- Animated Background DotField -->
        <div class="absolute inset-0 z-0 opacity-80">
            <DotField
                :dot-radius="2"
                :dot-spacing="15"
                :cursor-radius="400"
                :bulge-strength="75"
                glow-color="rgba(16, 185, 129, 0.4)"
            />
        </div>
        <div class="w-full md:max-xl:max-w-7xl  mx-auto relative z-10">
            <div class="gap-12 items-center mt-20 py-20">
                <!-- Text Content -->
                <div class="animate-fade-in-left text-left">
                    <h1 class="text-2xl md:text-5xl font-bold mb-3 text-white">
                        Abdulmuiz Farayola
                    </h1>

                    <div class="scrolling-text">
                        <div class="rail">
                            <h2>Software Engineer.</h2>
                            <h2>Frontend Engineer.</h2>
                            <h2>Frontend Software Developer.</h2>
                        </div>
                    </div>

                    <p class="text-lg md:text-xl text-green-200 my-8 max-w-2xl">
                        Crafting exceptional digital experiences with modern
                        technologies.
                    </p>

                    <div class="flex items-center justify-center text-center gap-2 md:gap-4 h-16">
                        <div class="rotatingHeader">
                            <h3>Research .</h3>
                        </div>

                        <div class="rotatingHeader">
                            <h3>Build .</h3>
                        </div>

                        <div class="rotatingHeader">
                            <h3>Test .</h3>
                        </div>

                        <div class="rotatingHeader">
                            <h3>Deliver .</h3>
                        </div>

                        <div class="rotatingHeader">
                            <h3>Maintain .</h3>
                        </div>
                    </div>

                    <div
                        class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-8 w-full"
                    >
                        <NuxtLink to="/projects" class="btn-tertiary">
                            View My Work
                        </NuxtLink>
                        <a href="#about" class="btn-secondary"> Learn More </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
    import { ref, onMounted, onBeforeUnmount, nextTick } from "vue";
    import gsap from "gsap";
    import { ScrollTrigger } from "gsap/ScrollTrigger";
    import SplitText from "gsap/SplitText";
    import DotField from "~/components/DotField.vue";
    import { horizontalLoop, type HorizontalLoopTimeline } from "~/utils/horizontalLoop";

    // Register plugins (SSR-safe)
    if (typeof window !== "undefined") {
        gsap.registerPlugin(ScrollTrigger, SplitText);
    }

    interface RotatingHeader extends HTMLElement {
        originalSplit?: SplitText;
        cloneSplit?: SplitText;
        words?: string[];
        currentIndex?: number;
    }

    // ---- createHeaderAnimation ----
    function createHeaderAnimation(header: RotatingHeader): gsap.core.Timeline {
        const duration = 0.4;
        const staggerConfig = {
            each: 0.03,
            ease: "power1.out",
            from: "start",
        } as const;

        const tl = gsap.timeline({ paused: true });

        // Animate original out (rotate down and fade)
        tl.to(
            header.originalSplit!.chars as any,
            {
                duration,
                rotationX: 90,
                opacity: 0,
                transformOrigin: "50% 50% -20px",
                stagger: staggerConfig,
                ease: "power2.in",
            },
            0
        );

        // Prepare clone (rotate up, invisible)
        tl.set(
            header.cloneSplit!.chars as any,
            {
                rotationX: -90,
                opacity: 0,
                transformOrigin: "50% 50% -20px",
            },
            duration * 0.3
        );

        // Animate clone in (rotate to 0 and fade in)
        tl.to(
            header.cloneSplit!.chars as any,
            {
                duration,
                rotationX: 0,
                opacity: 1,
                stagger: staggerConfig,
                ease: "power2.out",
            },
            duration * 0.5
        );

        return tl;
    }

    // ---- State ----
    const heroRef = ref<HTMLElement | null>(null);
    const headerIntervals: number[] = [];
    const trackedHeaders: RotatingHeader[] = [];
    let heroCtx: gsap.Context | null = null;
    let htl: HorizontalLoopTimeline | null = null;
    let visibilityObserver: IntersectionObserver | null = null;
    let isHeroVisible = true;

    // ---- Mount ----
    onMounted(async () => {
        await nextTick();
        if (typeof window === "undefined") return;

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReducedMotion) return;

        if ("IntersectionObserver" in window && heroRef.value) {
            visibilityObserver = new IntersectionObserver(
                (entries) => {
                    const entry = entries[0];
                    if (!entry) return;
                    isHeroVisible = entry.isIntersecting;
                    if (htl) {
                        if (isHeroVisible) htl.play();
                        else htl.pause();
                    }
                },
                { threshold: 0 }
            );
            visibilityObserver.observe(heroRef.value);
        }

        heroCtx = gsap.context(() => {
            // 1) Horizontal loop + ScrollTrigger
            const scrollingText = gsap.utils.toArray<HTMLElement>(".rail h2");
            if (scrollingText.length > 0) {
                htl = horizontalLoop(scrollingText, { repeat: -1, speed: 1.2 });

                let speedTween: gsap.core.Timeline | null = null;

                ScrollTrigger.create({
                    trigger: ".scrolling-text",
                    start: "top bottom",
                    end: "bottom top",
                    markers: false,
                    onUpdate: (self) => {
                        if (!htl) return;
                        if (speedTween) speedTween.kill();

                        speedTween = gsap
                            .timeline()
                            .to(htl, { timeScale: 3 * self.direction, duration: 1.5 })
                            .to(
                                htl,
                                { timeScale: 1 * self.direction, duration: 2.5 },
                                "+=0.5"
                            );
                    },
                });
            }

            // 2) Rotating headers with word cycling
            const rotatingHeaders =
                document.querySelectorAll<RotatingHeader>(".rotatingHeader");

            const wordLists = [
                ["Research", "Analyze", "Discover", "Explore"],
                ["Build", "Create", "Design", "Develop"],
                ["Test", "Debug", "Verify", "Validate"],
                ["Deliver", "Deploy", "Ship", "Launch"],
                ["Maintain", "Support", "Update", "Improve"],
            ];

            rotatingHeaders.forEach((header, idx) => {
                const originalH3 = header.querySelector("h3");
                if (!originalH3) {
                    console.warn(`rotatingHeader[${idx}] has no <h3>`);
                    return;
                }

                trackedHeaders.push(header);

                gsap.set(header, {
                    position: "relative",
                    display: "inline-block",
                    overflow: "hidden",
                });

                const currentText = originalH3.textContent ?? "Word";
                header.words = wordLists[idx] || [currentText];
                header.currentIndex = 0;

                const cloneH3 = originalH3.cloneNode(true) as HTMLElement;
                header.appendChild(cloneH3);
                gsap.set(cloneH3, {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                });

                header.originalSplit = new SplitText(originalH3, { type: "chars" });
                header.cloneSplit = new SplitText(cloneH3, { type: "chars" });

                gsap.set(header.cloneSplit.chars as any, {
                    rotationX: -90,
                    opacity: 0,
                });

                const rotate = () => {
                    if (!isHeroVisible || document.hidden) return;

                    const nextIndex = (header.currentIndex! + 1) % header.words!.length;
                    const nextWord = (header.words![nextIndex] ?? "") + " .";

                    header.cloneSplit?.revert();
                    cloneH3.textContent = nextWord;
                    header.cloneSplit = new SplitText(cloneH3, { type: "chars" });
                    gsap.set(header.cloneSplit.chars as any, {
                        rotationX: -90,
                        opacity: 0,
                    });

                    const tl = createHeaderAnimation(header);
                    tl.play();

                    tl.eventCallback("onComplete", () => {
                        header.originalSplit?.revert();
                        originalH3.textContent = nextWord;
                        header.originalSplit = new SplitText(originalH3, {
                            type: "chars",
                        });
                        gsap.set(header.originalSplit.chars as any, {
                            rotationX: 0,
                            opacity: 1,
                        });

                        header.currentIndex = nextIndex;
                    });
                };

                gsap.delayedCall(1.5, () => {
                    rotate();
                    const id = window.setInterval(rotate, 3000);
                    headerIntervals.push(id);
                });
            });
        });
    });

    // ---- Cleanup ----
    onBeforeUnmount(() => {
        headerIntervals.forEach(clearInterval);
        headerIntervals.length = 0;
        trackedHeaders.forEach((h) => {
            h.originalSplit?.revert();
            h.cloneSplit?.revert();
        });
        trackedHeaders.length = 0;
        visibilityObserver?.disconnect();
        visibilityObserver = null;
        htl?.cleanup();
        htl = null;
        if (heroCtx) {
            heroCtx.revert();
            heroCtx = null;
        }
    });
</script>
