<script lang="ts">
	import { Menu, X } from "@lucide/svelte";
	import { onMount } from "svelte";
	import "./layout.css";
	import AnimatedThemeToggler from "#lib/components/magic/animated-theme-toggler/animated-theme-toggler.svelte";
	import AiBadge from "#lib/AiBadge.svelte";
	import favicon from "#lib/assets/favicon.svg";
	import { ModeWatcher } from "mode-watcher";
	import { ScrollProgress } from "#lib/components/magic/scroll-progress/index.js";

	let { children } = $props();

	// Mouse tracking and cursor state
	let isHovering = $state(false);
	let isScrolled = $state(false);
	let canvasEl = $state<HTMLCanvasElement | null>(null);

	const navItems = [
		{ id: "experience", label: "Experience" },
		{ id: "projects", label: "Projects" },
		{ id: "skills", label: "Skills" },
		{ id: "career-goal", label: "Career" },
		{ id: "education", label: "Education" },
	];
	let activeSection = $state("");
	let menuOpen = $state(false);

	const description =
		"Bui Thanh Luan (Lucas), Software Engineer building backend systems with Node.js/TypeScript and Go.";
	const pageTitle = "Bui Thanh Luan (Lucas) | Software Engineer";

	// Header state and current-section marker
	onMount(() => {
		const handleHeaderScroll = () => {
			isScrolled = window.scrollY > 20;
			const atBottom =
				window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
			const passed = navItems.filter(
				({ id }) =>
					(document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <=
					120,
			);
			activeSection = atBottom
				? navItems[navItems.length - 1].id
				: (passed.at(-1)?.id ?? "");
		};
		window.addEventListener("scroll", handleHeaderScroll, { passive: true });
		handleHeaderScroll(); // initial state

		return () => window.removeEventListener("scroll", handleHeaderScroll);
	});

	// Comet cursor trail
	onMount(() => {
		// Decoration only: skip for reduced motion and for touch screens
		if (
			window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
			!window.matchMedia("(pointer: fine)").matches
		)
			return;

		const canvas = canvasEl;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		let width = (canvas.width = window.innerWidth);
		let height = (canvas.height = window.innerHeight);

		const handleResize = () => {
			width = canvas.width = window.innerWidth;
			height = canvas.height = window.innerHeight;
		};
		window.addEventListener("resize", handleResize);

		// Particle structures
		interface Spark {
			x: number;
			y: number;
			vx: number;
			vy: number;
			alpha: number;
			size: number;
			color: string;
		}

		interface TrailPoint {
			x: number;
			y: number;
			age: number;
		}

		let sparks: Spark[] = [];
		let trail: TrailPoint[] = [];
		const maxTrail = 18;

		const handleMouseMove = (e: MouseEvent) => {
			// Append point to trail
			trail.unshift({ x: e.clientX, y: e.clientY, age: 0 });
			if (trail.length > maxTrail) {
				trail.pop();
			}

			// Decide color based on dark mode class
			const isDark = document.documentElement.classList.contains("dark");
			const sparkColor = isDark
				? Math.random() > 0.5
					? "#06b6d4"
					: "#8b5cf6"
				: Math.random() > 0.5
					? "#8b5cf6"
					: "#ec4899";

			// Spawn sparkles
			if (Math.random() < 0.65) {
				sparks.push({
					x: e.clientX,
					y: e.clientY,
					vx: (Math.random() - 0.5) * 3,
					vy: (Math.random() - 0.5) * 3,
					alpha: 1.0,
					size: Math.random() * 2.5 + 1.2,
					color: sparkColor,
				});
			}

			// Spotlight effect coordinator
			const target = e.target as HTMLElement;
			const card = target.closest(".spotlight-card") as HTMLElement;
			if (card) {
				const rect = card.getBoundingClientRect();
				const x = e.clientX - rect.left;
				const y = e.clientY - rect.top;
				card.style.setProperty("--mouse-x", `${x}px`);
				card.style.setProperty("--mouse-y", `${y}px`);
			}

			// Interactive hover detection
			const interactive = target.closest(
				'a, button, select, input, [role="button"], .interactive-element',
			);
			isHovering = !!interactive;
		};

		window.addEventListener("mousemove", handleMouseMove);

		let animId: number;
		const tick = () => {
			ctx.clearRect(0, 0, width, height);

			const isDark = document.documentElement.classList.contains("dark");
			const glowColor = isDark ? "#06b6d4" : "#8b5cf6";
			const trailColor = isDark
				? "rgba(6, 182, 212, 0.45)"
				: "rgba(139, 92, 246, 0.45)";

			// 1. Draw tapered comet trail
			if (trail.length > 1) {
				for (let i = 0; i < trail.length - 1; i++) {
					const p1 = trail[i];
					const p2 = trail[i + 1];
					const ratio = 1 - i / trail.length;

					ctx.beginPath();
					ctx.moveTo(p1.x, p1.y);
					ctx.lineTo(p2.x, p2.y);

					ctx.strokeStyle = trailColor;
					ctx.lineWidth = ratio * (isHovering ? 10 : 5);
					ctx.lineCap = "round";
					ctx.shadowBlur = ratio * 15;
					ctx.shadowColor = glowColor;
					ctx.stroke();
				}

				// Draw high-intensity white core
				ctx.beginPath();
				ctx.moveTo(trail[0].x, trail[0].y);
				for (let i = 1; i < trail.length; i++) {
					ctx.lineTo(trail[i].x, trail[i].y);
				}
				ctx.strokeStyle = "#ffffff";
				ctx.lineWidth = isHovering ? 2.5 : 1.5;
				ctx.shadowBlur = 4;
				ctx.shadowColor = "#ffffff";
				ctx.stroke();
			}

			// Update trail points
			trail.forEach((p) => p.age++);
			trail = trail.filter((p) => p.age < maxTrail);

			// 2. Draw fading spark particles
			for (let i = sparks.length - 1; i >= 0; i--) {
				const spark = sparks[i];
				spark.x += spark.vx;
				spark.y += spark.vy;
				spark.alpha -= 0.022;

				if (spark.alpha <= 0) {
					sparks.splice(i, 1);
					continue;
				}

				ctx.save();
				ctx.globalAlpha = spark.alpha;
				ctx.beginPath();
				ctx.arc(spark.x, spark.y, spark.size, 0, Math.PI * 2);
				ctx.fillStyle = spark.color;
				ctx.shadowBlur = 8;
				ctx.shadowColor = spark.color;
				ctx.fill();
				ctx.restore();
			}

			animId = requestAnimationFrame(tick);
		};
		tick();

		return () => {
			window.removeEventListener("mousemove", handleMouseMove);
			window.removeEventListener("resize", handleResize);
			cancelAnimationFrame(animId);
		};
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{pageTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://luanbt21.github.io/" />
	<meta property="og:type" content="profile" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="https://luanbt21.github.io/" />
	<meta name="twitter:card" content="summary" />
</svelte:head>

<svelte:window onkeydown={(e) => e.key === "Escape" && (menuOpen = false)} />

<a
	href="#content"
	class="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-60 focus:bg-violet-700 focus:px-4 focus:py-3 focus:font-semibold focus:text-white"
	>Skip to content</a
>

{#snippet navLink(item: { id: string; label: string }, classes: string)}
	<a
		href="#{item.id}"
		aria-current={activeSection === item.id ? "true" : undefined}
		onclick={() => (menuOpen = false)}
		class="{classes} text-sm font-semibold underline-offset-8 decoration-2 hover:text-violet-700 dark:hover:text-brand-cyan {activeSection ===
		item.id
			? 'underline text-violet-700 dark:text-brand-cyan'
			: 'text-slate-700 dark:text-slate-300'}">{item.label}</a
	>
{/snippet}

<!-- Canvas-based Comet Cursor Trail -->
<canvas bind:this={canvasEl} class="pointer-events-none fixed inset-0 z-10 print:hidden"
></canvas>

<ModeWatcher />
<div class="relative min-h-screen bg-grid-pattern pb-16 overflow-x-clip">
	<!-- Liquid Background Blobs -->
	<div
		class="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-cyan/15 rounded-full filter blur-[120px] -z-10 animate-blob pointer-events-none print:hidden"
	></div>
	<div
		class="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-brand-purple/15 rounded-full filter blur-[120px] -z-10 animate-blob pointer-events-none print:hidden"
		style="animation-delay: 5s;"
	></div>
	<div
		class="absolute top-[40%] left-[30%] w-[400px] h-[400px] bg-brand-pink/10 rounded-full filter blur-[120px] -z-10 animate-blob pointer-events-none print:hidden"
		style="animation-delay: 10s;"
	></div>

	<!-- Sticky Header Capsule -->
	<div
		class="print:hidden sticky top-0 z-50 w-full flex justify-center pointer-events-none transition-all duration-500 {isScrolled
			? 'pt-0 px-0'
			: 'pt-4 px-4'}"
	>
		<header
			class="pointer-events-auto flex items-center justify-center w-full backdrop-blur-xl transition-all duration-500 {isScrolled
				? 'max-w-full rounded-none border-b border-t-0 border-x-0 border-slate-200/80 dark:border-white/20 px-6 sm:px-10 py-3 bg-white/80 dark:bg-slate-950/80 shadow-lg'
				: 'max-w-5xl rounded-4xl border border-slate-200/40 dark:border-white/10 px-6 py-3.5 bg-white/40 dark:bg-slate-950/40 shadow-md'}"
		>
			<div class="flex items-center justify-between w-full max-w-6xl">
				<a href="/" class="flex min-h-11 items-center space-x-2 select-none group">
					<div
						class="w-7 h-7 rounded-lg bg-linear-to-tr from-cyan-800 to-violet-700 flex items-center justify-center font-bold text-white text-xs group-hover:scale-105 transition-transform"
						aria-hidden="true"
					>
						L
					</div>
					<span
						class="font-extrabold text-xs sm:text-sm text-slate-800 dark:text-slate-200"
					>
						Bui Thanh Luan
					</span>
				</a>

				<div class="flex items-center gap-2 md:gap-5">
					<nav class="hidden md:flex items-center gap-5" aria-label="Sections">
						{#each navItems as item}
							{@render navLink(item, "min-h-11 content-center")}
						{/each}
					</nav>

					<AnimatedThemeToggler
						class="w-11 h-11 rounded-full flex items-center justify-center bg-white/40 dark:bg-slate-900/40 border border-slate-300 dark:border-white/10 hover:scale-105 transition-transform"
					/>

					<button
						type="button"
						class="md:hidden w-11 h-11 rounded-full flex items-center justify-center border border-slate-300 dark:border-white/10"
						aria-expanded={menuOpen}
						aria-controls="mobile-menu"
						onclick={() => (menuOpen = !menuOpen)}
					>
						{#if menuOpen}<X />{:else}<Menu />{/if}
						<span class="sr-only">Menu</span>
					</button>
				</div>
			</div>
			{#if menuOpen}
				<nav
					id="mobile-menu"
					class="md:hidden absolute right-3 top-full mt-1 w-52 border border-slate-200 dark:border-white/15 bg-white dark:bg-slate-950 p-2 shadow-lg"
					aria-label="Sections"
				>
					{#each navItems as item}
						{@render navLink(item, "flex min-h-11 items-center px-3")}
					{/each}
				</nav>
			{/if}
			<ScrollProgress />
		</header>
	</div>

	<!-- Main content slot -->
	<main
		id="content"
		tabindex="-1"
		class="relative max-w-6xl mx-auto px-4 sm:px-8 py-4 z-20"
	>
		{@render children()}
	</main>

	<!-- Footer -->
	<footer
		class="relative w-full mt-24 border-t border-white/10 dark:border-white/5 pt-8 text-center max-w-6xl mx-auto px-4 sm:px-8 z-20"
	>
		<div
			class="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400"
		>
			<div>
				© {new Date().getFullYear()} Bui Thanh Luan (Lucas). All rights reserved.
			</div>

			<div class="flex items-center gap-2 print:hidden">
				<AiBadge />
			</div>
		</div>
	</footer>
</div>
