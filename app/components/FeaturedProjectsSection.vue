<template>
    <section
        id="projects-section"
        class="section-padding"
    >
        <div class="container-width">
            <div class="text-center mb-16 animate-fade-in-up">
                <h2
                    class="text-4xl font-bold mb-4 text-primary dark:text-green-200"
                >
                    Featured Projects
                </h2>
                <p
                    class="text-green-600 dark:text-green-400 text-lg max-w-2xl mx-auto"
                >
                    A selection of recent projects that showcase my skills
                    and passion for development
                </p>
            </div>

            <!-- Horizontal scrolling container for medium/large screens -->
            <div id="featured-projects" ref="projectsSectionRef" class="hidden md:block h-[85dvh] mb-12 relative overflow-hidden">
                <div
                    ref="projectsContainer"
                    class="flex gap-8 will-change-transform"
                >
                    <FeaturedProjectCard
                        v-for="(project, index) in featuredProjects"
                        :key="project.slug"
                        :project="project"
                        class="flex-shrink-0 w-[70vw] h-[50vh] animate-fade-in-up"
                        :style="{ animationDelay: `${index * 0.2}s` }"
                    />
                </div>
            </div>

            <!-- Regular stacked grid for smaller screens -->
            <div class="grid grid-cols-1 gap-6 mb-12 md:hidden">
                <FeaturedProjectCard
                    v-for="project in featuredProjects"
                    :key="project.slug"
                    :project="project"
                />
            </div>

            <div class="text-center animate-fade-in-up">
                <NuxtLink to="/projects" class="btn-primary">
                    View All Projects
                </NuxtLink>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
    import { ref, onMounted, onUnmounted } from "vue";
    import { gsap } from "gsap";
    import { ScrollTrigger } from "gsap/ScrollTrigger";
    import projectsData from '~/data/projects';

    const projectsSectionRef = ref<HTMLElement | null>(null);
    const projectsContainer = ref<HTMLElement | null>(null);
    let mm: gsap.MatchMedia | null = null;

    const featuredSlugs = ["the-cape-farms", "farmx", "teeketing", "greenfield-university-portal"];
    const featuredProjects = featuredSlugs
        .filter((slug) => Boolean(projectsData[slug]))
        .map(slug => ({
            ...projectsData[slug]!,
            slug
        }));

    onMounted(() => {
        if (!import.meta.client) return;
        gsap.registerPlugin(ScrollTrigger);

        const projectsSection = projectsSectionRef.value;
        const projectsContainerEl = projectsContainer.value;

        if (!projectsSection || !projectsContainerEl) return;

        mm = gsap.matchMedia();
        mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
            const getMaxScroll = () =>
                Math.max(0, projectsContainerEl.scrollWidth - projectsSection.clientWidth);

            const st = ScrollTrigger.create({
                trigger: projectsSection,
                start: "top 20%",
                end: () => `+=${Math.max(window.innerHeight * 1.5, getMaxScroll())}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    gsap.set(projectsContainerEl, {
                        x: -self.progress * getMaxScroll(),
                    });
                },
            });

            return () => {
                st.kill();
                gsap.set(projectsContainerEl, { clearProps: "x" });
            };
        });
    });

    onUnmounted(() => {
        mm?.revert();
        mm = null;
    });
</script>