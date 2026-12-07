<template>
    <section
        id="services"
        class="section-padding relative mx-5 sm:mx-10 rounded-3xl bg-[#8EB69B] dark:bg-gray-900 shadow-xl my-20 overflow-hidden"
    >
        <!-- Section Header -->
        <div class="container-width relative z-20">
            <div class="text-center mb-16 animate-fade-in-up">
                <h2 class="text-4xl font-bold mb-4 text-primary dark:text-green-200">
                    What I Deliver
                </h2>
                <p class="text-green-700 dark:text-green-300 text-lg max-w-2xl mx-auto leading-relaxed">
                    I build high-performance, reliable, and beautifully crafted software solutions. Here is a breakdown of the services I render as a software engineer.
                </p>
            </div>
        </div>

        <!-- Marquee Strip -->
        <div class="relative overflow-hidden">
            <!-- Left fade -->
            <div class="pointer-events-none absolute left-0 top-0 h-full w-24 z-10 bg-gradient-to-r from-[#8EB69B] dark:from-gray-900 to-transparent" />
            <!-- Right fade -->
            <div class="pointer-events-none absolute right-0 top-0 h-full w-24 z-10 bg-gradient-to-l from-[#8EB69B] dark:from-gray-900 to-transparent" />

            <!-- Scrolling track — overflow visible so GSAP can reposition items off-screen -->
            <div ref="trackRef" class="flex gap-6 pb-4 will-change-transform">
                <div
                    v-for="service in services"
                    :key="service.title"
                    class="marquee-item flex-shrink-0 w-72 md:w-80"
                >
                    <!-- Card: front shows icon + title; hover reveals description + techs -->
                    <div class="group relative h-64 rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing select-none shadow-sm border border-green-200 bg-white dark:bg-gray-900">

                        <!-- Front face -->
                        <div class="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0">
                            <div class="w-14 h-14 flex items-center justify-center rounded-2xl bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-400">
                                <component :is="service.icon" class="w-7 h-7" />
                            </div>
                            <h3 class="text-lg font-bold text-center text-primary dark:text-green-200 leading-snug">
                                {{ service.title }}
                            </h3>
                        </div>

                        <!-- Hover reveal overlay: slides up from the bottom -->
                        <div class="absolute inset-0 flex flex-col justify-between p-6 bg-gradient-to-br from-green-700 to-[#235347] dark:from-green-800 dark:to-green-950 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-300 ease-out">
                            <!-- Faint icon watermark -->
                            <div class="absolute top-4 right-4 opacity-10 text-white">
                                <component :is="service.icon" class="w-16 h-16" />
                            </div>

                            <div>
                                <h3 class="text-base font-bold text-white mb-2 leading-snug">
                                    {{ service.title }}
                                </h3>
                                <p class="text-green-100 text-xs leading-relaxed line-clamp-4">
                                    {{ service.description }}
                                </p>
                            </div>

                            <div class="flex flex-wrap gap-1.5 mt-3">
                                <span
                                    v-for="tech in service.techs"
                                    :key="tech"
                                    class="px-2 py-0.5 text-[11px] font-medium rounded-full bg-white/15 text-white/90 border border-white/20"
                                >
                                    {{ tech }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { Monitor, Server, Smartphone, Cloud, Cpu, Zap } from "lucide-vue-next";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { horizontalLoop, type HorizontalLoopTimeline } from "~/utils/horizontalLoop";

if (typeof window !== "undefined") {
    gsap.registerPlugin(Draggable, InertiaPlugin);
}

// Data
const services = [
    {
        title: "Frontend Development",
        description: "Responsive, interactive, and pixel-perfect user interfaces built with modern Vue and React frameworks. Prioritizing layout consistency, speed, and standard accessibility.",
        icon: Monitor,
        techs: ["Vue 3", "React", "Nuxt 3", "Tailwind CSS", "TypeScript"]
    },
    {
        title: "Backend & API Design",
        description: "Scalable, secure server-side logic and database architecture. Implementing high-performance RESTful and GraphQL APIs with robust security checks.",
        icon: Server,
        techs: ["Node.js", "Express", ".NET Core", "PostgreSQL", "Supabase"]
    },
    {
        title: "Mobile Applications",
        description: "Cross-platform mobile apps for iOS and Android built using React Native and Flutter. Designed for optimal device performance and native UI experience.",
        icon: Smartphone,
        techs: ["React Native", "Flutter", "PWAs", "Mobile UX"]
    },
    {
        title: "Cloud Infrastructure & DevOps",
        description: "Deployment automation, continuous integration workflows, and serverless hosting architecture. Utilizing containers for reproducible environments.",
        icon: Cloud,
        techs: ["Docker", "GCP", "CI/CD", "GitHub Actions", "Vercel"]
    },
    {
        title: "System Design & Architecture",
        description: "Designing structured database schemas, microservice separation, and component hierarchies. Ensuring the product codebase remains modular and extensible.",
        icon: Cpu,
        techs: ["SOLID", "OOP", "Database Normalization", "MVC/Clean", "MVVM"]
    },
    {
        title: "Performance & SEO Audit",
        description: "Auditing core vitals to fix hydration errors, render-blocking scripts, and asset size overheads. Perfecting Lighthouse and Search Engine indexing.",
        icon: Zap,
        techs: ["Lighthouse", "Core Web Vitals", "SEO Metas", "Vite Opts"]
    }
];

// GSAP Horizontal Loop

const trackRef = ref<HTMLElement | null>(null);

let loop: HorizontalLoopTimeline | null = null;
const itemCleanups: Array<() => void> = [];

onMounted(() => {
    if (!trackRef.value) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = trackRef.value.querySelectorAll<HTMLElement>(".marquee-item");

    loop = horizontalLoop(items, {
        repeat: -1,
        paddingRight: 24,
        speed: 0.5,
        draggable: true,
    });

    const handleEnter = () => loop?.pause();
    const handleLeave = () => loop?.play();

    items.forEach((item) => {
        item.addEventListener("mouseenter", handleEnter);
        item.addEventListener("mouseleave", handleLeave);
        itemCleanups.push(() => {
            item.removeEventListener("mouseenter", handleEnter);
            item.removeEventListener("mouseleave", handleLeave);
        });
    });
});

onUnmounted(() => {
    itemCleanups.forEach((fn) => fn());
    itemCleanups.length = 0;
    loop?.cleanup();
    loop = null;
});
</script>
