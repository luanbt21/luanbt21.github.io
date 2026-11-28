<script lang="ts">
	import AuroraText from "#lib/components/magic/aurora-text/aurora-text.svelte";
	import { companyLinks, projectLinks, techLinks } from "#lib/links.js";
	import { onMount } from "svelte";

	// State for the scroll-driven SVG line
	let svgPath = $state<SVGPathElement | null>(null);

	onMount(() => {
		let ticking = false;
		const handleScroll = () => {
			if (!ticking) {
				window.requestAnimationFrame(() => {
					if (!svgPath) {
						ticking = false;
						return;
					}
					const timeline = document.getElementById("experience-timeline");
					if (!timeline) {
						ticking = false;
						return;
					}

					const rect = timeline.getBoundingClientRect();
					const windowHeight = window.innerHeight;

					// Draw the path as the timeline scrollport passes the middle of the screen
					const scrollStart = rect.top - windowHeight / 2;
					const totalScroll = rect.height;
					const progress = Math.min(Math.max(-scrollStart / totalScroll, 0), 1);

					const pathLength = svgPath.getTotalLength();
					svgPath.style.strokeDasharray = `${pathLength}`;
					svgPath.style.strokeDashoffset = `${pathLength * (1 - progress)}`;
					ticking = false;
				});
				ticking = true;
			}
		};

		window.addEventListener("scroll", handleScroll);
		window.addEventListener("resize", handleScroll);
		setTimeout(handleScroll, 100);

		// IntersectionObserver for lazy scroll reveal
		const revealObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add("revealed");
					}
				});
			},
			{
				threshold: 0.08,
				rootMargin: "0px 0px -40px 0px",
			},
		);

		// Query and observe items
		const revealElements = document.querySelectorAll(".reveal-on-scroll");
		revealElements.forEach((el) => revealObserver.observe(el));

		return () => {
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("resize", handleScroll);
			revealObserver.disconnect();
		};
	});

	// In-page anchors of the highlight project and work experience cards
	const slug = (text: string) =>
		text
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, "-")
			.replace(/^-|-$/g, "");
	const projectId = (title: string) => `project-${slug(title)}`;
	const jobId = (org: string) => `job-${slug(org)}`;

	const sideProjectTags = [
		"SvelteKit",
		"SVG Paths",
		"TailwindCSS",
		"Cloudflare Pages",
		"Cloudflare D1",
	];

	// Work Experience Data (newest first)
	const jobs = [
		{
			role: "Full Stack Engineer (Team Lead)",
			company: "Lyrax Technology JSC",
			org: "Lyrax",
			period: "May 2026 – Present",
			highlight: "Sport Analysis Platform",
			bullets: [
				"Designed a serverless architecture on AWS (Lambda, S3, SQS, DynamoDB) and estimated build effort and monthly cloud cost before development, choosing pay-per-use services so cost grows only with the number of matches processed.",
				"Led 3 developers: split work into tasks, reviewed every pull request and reported milestones to stakeholders.",
				"Set up the Python toolchain (uv, ruff) and an AI-agent workflow for spec analysis, code generation and tests, so lint, format and test checks run on every commit.",
			],
			tags: [
				"AWS Lambda",
				"S3",
				"SQS",
				"DynamoDB",
				"Python",
				"uv",
				"Ruff",
				"AI Agents",
			],
		},
		{
			role: "Backend Engineer (Team Lead)",
			company: "Swantech Technology JSC",
			org: "Swantech",
			period: "Mar 2025 – May 2026",
			highlight: "Academy School Management",
			bullets: [
				"Designed a TypeScript monorepo (Turborepo, pnpm, Bun, HonoJS, Prisma) with shared types across 4 core services (training management, question bank, student portal, records management) and several satellite services, so API contract changes fail at compile time instead of in production.",
				"Designed a PostgreSQL schema of ~200 tables (core entities and relations) with Prisma, adding indexes on the main query paths.",
				"Turned academic processes into technical specs with Product Owners and led a 3-person team to deliver them on schedule.",
			],
			tags: [
				"TypeScript",
				"Turborepo",
				"pnpm",
				"Bun",
				"HonoJS",
				"Prisma",
				"PostgreSQL",
			],
		},
		{
			role: "Full Stack Engineer",
			company: "Song Phan Technology JSC",
			org: "Song Phan",
			period: "Nov 2023 – Feb 2025",
			bullets: [
				"Built REST APIs in NestJS and Go (Gin) with request-context middleware that traces every request end to end.",
				"Built a Kafka-based event pipeline that tracks goods movement and stock levels in real time across multiple warehouses.",
				"Introduced TDD and kept unit/E2E coverage above 80% on core modules.",
				"Built an online exam platform with real-time progress tracking and randomized question sets to prevent cheating.",
			],
			tags: ["NestJS", "Go", "Gin", "Kafka", "TDD"],
		},
		{
			role: "Backend Developer",
			company: "CMC Global Company Limited",
			org: "CMC Global",
			period: "Jun 2022 – Oct 2023",
			highlight: "Online Payment (Boost Malaysia)",
			bullets: [
				"Rewrote synchronous legacy jobs as Go worker pools, so jobs run in parallel and no longer block API requests.",
				"Traced production incidents through DataDog and OpenTelemetry to their root cause and fixed them at the source so the same issues did not come back.",
				"Deployed services to AWS on Kubernetes with Helm and Jenkins, using health checks and rolling updates for zero-downtime releases.",
			],
			tags: [
				"Go",
				"DataDog",
				"OpenTelemetry",
				"AWS",
				"Kubernetes",
				"Helm",
				"Jenkins",
			],
		},
	];

	// Projects Data
	const projects = [
		{
			title: "Sport Analysis Platform",
			org: "Lyrax",
			period: "May 2026 – Present",
			desc: "Handball video analysis platform that turns events from computer vision, speech-to-text, hotkeys and button maps into statistics, tactical insights and video highlights.",
			responsibilities: [
				"Designed the event ingestion flow (SQS → Lambda → DynamoDB) that merges automatic and manual inputs into one match timeline, queuing bursts during live matches instead of losing events.",
				"Built statistics, win-rate prediction and LLM-written match summaries shown in interactive charts.",
				"Built a Go + FFmpeg highlight export service that reads only the needed byte ranges from S3 instead of downloading full match videos.",
			],
			tags: [
				"FastAPI",
				"TanStack Router",
				"TanStack Query",
				"AWS Lambda",
				"S3",
				"SQS",
				"DynamoDB",
				"Go",
				"FFmpeg",
				"LLM",
			],
		},
		{
			title: "Online Payment (Boost Malaysia)",
			org: "CMC Global",
			period: "Jul 2022 – Oct 2023",
			desc: "Merchant wallet for Malaysian SMEs accepting payments from DuitNow, e-wallets, local banks and Tap-to-Phone.",
			responsibilities: [
				"Integrated Paynet (DuitNow) and Gkash gateways so merchants accept payments from other wallets and local banks through one payment link.",
			],
			tags: [
				"Go",
				"Gin",
				"NestJS",
				"PostgreSQL",
				"Kafka",
				"AWS",
				"Kubernetes",
			],
		},
		{
			title: "Academy School Management",
			org: "Swantech",
			period: "Mar 2025 – May 2026",
			desc: "Modular platform for universities and academies covering lecturers, students, training, research and equipment; each school deploys only the modules it needs.",
			responsibilities: [
				"Built a graduation-audit rules engine that checks credits and requirements automatically, replacing manual review by academic staff.",
				"Designed a modular RBAC system covering lecturers, students and admins across all modules.",
			],
			tags: [
				"TypeScript",
				"HonoJS",
				"Next.js",
				"Prisma",
				"PostgreSQL",
				"Redis",
				"Kafka",
			],
		},
		{
			title: "Order Image Processing Service",
			org: "Freelance",
			period: "Aug 2025 – Oct 2025",
			desc: "Backend that receives image orders, validates and processes images, and updates order status.",
			responsibilities: [
				"Built a Rust pipeline for concurrent upload, resize and watermarking with low, steady memory use under concurrent load.",
				"Queued jobs through NATS so peak order volumes are buffered instead of dropped.",
			],
			tags: ["Rust", "NATS"],
		},
	];

	// Skills Data
	const skillGroups = [
		{
			category: "Languages",
			items: ["TypeScript", "Go", "Rust", "Python"],
		},
		{
			category: "Backend & Frameworks",
			items: [
				"Node.js",
				"NestJS",
				"HonoJS",
				"Bun",
				"Gin",
				"Echo",
				"SvelteKit",
				"FastAPI",
				"REST API design",
				"Microservices",
				"Event-driven architecture",
			],
		},
		{
			category: "Data & Messaging",
			items: [
				"PostgreSQL (schema design, indexing)",
				"Redis",
				"Kafka",
				"NATS",
				"AWS SQS",
				"DynamoDB",
				"MongoDB",
				"Prisma",
				"TypeORM",
			],
		},
		{
			category: "Cloud & DevOps",
			items: [
				"Docker",
				"Docker Compose",
				"Kubernetes",
				"Helm",
				"GitHub Actions",
				"Jenkins",
				"AWS",
				"AWS Lambda",
				"Amazon S3",
			],
		},
		{
			category: "Reliability",
			items: [
				"DataDog",
				"OpenTelemetry",
				"Structured logging",
				"Root-cause analysis",
				"Health checks",
				"Rolling updates",
				"TDD (unit/E2E)",
			],
		},
		{
			category: "Leadership",
			items: [
				"Technical estimation",
				"Cloud-cost evaluation",
				"Code review",
				"Clean Architecture",
				"AI-agent development workflow",
				"LLM integration",
			],
		},
	];

	// Career Goal Data
	const careerGoals = [
		{
			term: "Short term (1 year)",
			goal: "Own end-to-end architecture of a multi-service product, document decisions as ADRs, earn AWS Solutions Architect – Associate.",
		},
		{
			term: "Mid term (2–3 years)",
			goal: "Lead cross-team design reviews and trade-offs on cost, scalability and security; earn AWS Solutions Architect – Professional.",
		},
		{
			term: "Long term",
			goal: "Work as a Solution Architect, turning business requirements into system and cloud designs across teams.",
		},
	];
</script>

<!-- A tool or technology tag, linked to its official site when it has one -->
{#snippet tag(name: string, classes: string)}
	{#if techLinks[name]}
		<a
			href={techLinks[name]}
			target="_blank"
			rel="noopener noreferrer"
			class="{classes} interactive-element underline-offset-2 hover:underline hover:text-brand-cyan"
			>{name}</a
		>
	{:else}
		<span class={classes}>{name}</span>
	{/if}
{/snippet}

<!-- A company name, linked to its website when it is confirmed -->
{#snippet company(name: string, org: string)}
	{#if companyLinks[org]}
		<a
			href={companyLinks[org]}
			target="_blank"
			rel="noopener noreferrer"
			class="interactive-element underline underline-offset-4">{name}</a
		>
	{:else}
		{name}
	{/if}
{/snippet}

<!-- Hero Section -->
<section
	id="about"
	class="relative py-12 md:py-20 flex flex-col items-center text-center max-w-4xl mx-auto reveal-on-scroll"
>
	<h1
		class="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight pb-2"
	>
		<AuroraText>Bui Thanh Luan (Lucas)</AuroraText>
	</h1>

	<p
		class="mt-4 text-xl md:text-2xl font-semibold text-brand-purple dark:text-brand-cyan"
	>
		Software Engineer
	</p>

	<p
		class="mt-6 text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl"
	>
		Software Engineer with 4+ years building production backend systems in <strong
			>Node.js/TypeScript</strong
		>
		and <strong>Go</strong>, including high-concurrency, event-driven services
		(Kafka, NATS, SQS) on Kubernetes and AWS. Has built LLM features and uses AI
		agents in daily development. Led 3-person backend teams at two companies,
		owning architecture, estimation and cloud-cost decisions. Handles production
		incidents by reviewing logs and traces, finding the root cause and fixing it
		at the source instead of patching symptoms. Working toward a Solution
		Architect role.
	</p>

	<!-- Quick info & Contacts grid -->
	<div
		class="mt-8 flex flex-wrap justify-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-300"
	>
		<a
			href="mailto:luanbt21@gmail.com"
			class="flex items-center gap-2 px-4 py-2 rounded-full glass-card hover:text-brand-cyan select-none interactive-element"
		>
			<svg
				class="w-4 h-4"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				stroke-width="2"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
				/>
			</svg>
			luanbt21@gmail.com
		</a>
		<a
			href="tel:0966006367"
			class="flex items-center gap-2 px-4 py-2 rounded-full glass-card hover:text-brand-cyan select-none interactive-element"
		>
			<svg
				class="w-4 h-4"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				stroke-width="2"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
				/>
			</svg>
			0966006367
		</a>
		<a
			href="https://github.com/luanbt21"
			target="_blank"
			rel="noopener noreferrer"
			class="flex items-center gap-2 px-4 py-2 rounded-full glass-card hover:text-brand-cyan select-none interactive-element"
		>
			<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
				<path
					fill-rule="evenodd"
					d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"
					clip-rule="evenodd"
				/>
			</svg>
			GitHub
		</a>
		<span
			class="flex items-center gap-2 px-4 py-2 rounded-full glass-panel select-none"
		>
			<svg
				class="w-4 h-4 text-brand-purple"
				fill="none"
				viewBox="0 0 24 24"
				stroke="currentColor"
				stroke-width="2"
			>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
				/>
				<path
					stroke-linecap="round"
					stroke-linejoin="round"
					d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
				/>
			</svg>
			Hanoi, Vietnam
		</span>
	</div>
</section>

<!-- Featured Side Project Section -->
<section
	id="side-project"
	class="py-12 border-t border-white/10 dark:border-white/5 reveal-on-scroll"
>
	<div class="text-center mb-12">
		<h2
			class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
		>
			Featured Side Project
		</h2>
		<p class="mt-2 text-slate-500 dark:text-slate-400">
			Innovative interactive lineage web platform
		</p>
	</div>

	<div
		class="glass-panel rounded-3xl p-6 md:p-8 spotlight-card border-white/20 max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center"
	>
		<div class="flex-1 space-y-4">
			<div class="flex items-center gap-2">
				<span
					class="bg-brand-cyan/20 text-brand-cyan dark:text-brand-cyan text-xs font-semibold px-2.5 py-1 rounded-full"
					>Web App</span
				>
				<span
					class="bg-brand-purple/20 text-brand-purple dark:text-brand-purple text-xs font-semibold px-2.5 py-1 rounded-full"
					>Interactive SVG</span
				>
			</div>

			<h3 class="text-2xl font-bold text-slate-900 dark:text-white">
				Interactive Family Tree Mapping
			</h3>

			<p
				class="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed"
			>
				An elegant, high-performance web platform built to map and traverse
				large family lineages. It features fluid navigation controls, instant
				search-to-node focus, and responsive connecting nodes with customized
				responsive drawing layouts.
			</p>

			<div class="flex flex-wrap gap-2 pt-2">
				{#each sideProjectTags as name}
					{@render tag(
						name,
						"text-xs px-2.5 py-1 rounded bg-black/5 dark:bg-white/5 border border-white/10 font-mono text-slate-600 dark:text-slate-300",
					)}
				{/each}
			</div>

			<div class="pt-4">
				<a
					href="https://family-tree.luanbt.com/"
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-linear-to-r from-brand-cyan to-brand-purple text-white font-semibold text-sm hover:shadow-lg hover:shadow-brand-cyan/20 hover:scale-105 transition-all select-none interactive-element"
				>
					Visit family-tree.luanbt.com
					<svg
						class="w-4 h-4"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						stroke-width="2"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M10 6H6a2 2 0 00-2 2v10a2 2 0 00-2 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
						/>
					</svg>
				</a>
			</div>
		</div>

		<!-- Interactive representation visual of the tree -->
		<div
			class="w-full md:w-72 h-48 md:h-64 rounded-2xl bg-black/10 dark:bg-white/5 border border-white/10 flex flex-col items-center justify-center p-4 relative overflow-hidden select-none"
		>
			<!-- Mini background drawing representation -->
			<svg
				class="absolute inset-0 w-full h-full opacity-30 dark:opacity-20"
				fill="none"
				viewBox="0 0 288 220"
			>
				<path
					d="M 144 20 C 144 80, 72 80, 72 140 M 144 20 C 144 80, 216 80, 216 140 M 72 140 L 72 200 M 216 140 L 216 200"
					stroke="currentColor"
					stroke-width="2"
				/>
			</svg>

			<div class="z-10 flex flex-col items-center gap-2">
				<div
					class="p-2 rounded-xl bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan"
				>
					<svg
						class="w-8 h-8"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						stroke-width="2"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
						/>
					</svg>
				</div>
				<span class="text-sm font-semibold text-slate-800 dark:text-slate-200"
					>Interactive Lineage Graph</span
				>
				<span class="text-xs text-slate-500 dark:text-slate-400"
					>Auto-organizing layout engine</span
				>
			</div>
		</div>
	</div>
</section>

<!-- Work Experience (Timeline) Section -->
<section
	id="experience"
	class="py-12 border-t border-white/10 dark:border-white/5"
>
	<div class="text-center mb-12 reveal-on-scroll">
		<h2
			class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
		>
			Work Experience
		</h2>
		<p class="mt-2 text-slate-500 dark:text-slate-400">
			4+ years building production backend systems
		</p>
	</div>

	<!-- Relative Timeline wrapper -->
	<div
		id="experience-timeline"
		class="relative max-w-4xl mx-auto pl-8 md:pl-12"
	>
		<!-- SVG Draw Line connecting events -->
		<div class="absolute left-[7px] md:left-[11px] top-4 bottom-4 w-1 -z-10">
			<svg class="w-full h-full" preserveAspectRatio="none" fill="none">
				<!-- Background Line -->
				<line
					x1="2"
					y1="0"
					x2="2"
					y2="100%"
					stroke="rgba(139, 92, 246, 0.15)"
					stroke-width="3"
					stroke-linecap="round"
				/>
				<!-- Animated overlay Line -->
				<path
					bind:this={svgPath}
					class="svg-draw-path"
					d="M 2 0 L 2 10000"
					stroke="url(#gradient-accent)"
					stroke-width="3"
					stroke-linecap="round"
				/>

				<defs>
					<linearGradient id="gradient-accent" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stop-color="#06b6d4" />
						<stop offset="100%" stop-color="#8b5cf6" />
					</linearGradient>
				</defs>
			</svg>
		</div>

		{#each jobs as job, i}
			<div
				id={jobId(job.org)}
				class="scroll-mt-24 relative mb-16 last:mb-0 reveal-on-scroll"
			>
				<!-- Marker node: the current job pulses -->
				<div
					class={[
						"absolute left-[-31px] md:left-[-39px] top-1.5 w-5 h-5 rounded-full bg-[#060814] border-2 flex items-center justify-center shadow-lg",
						i === 0 ? "border-brand-cyan" : "border-brand-purple",
					]}
				>
					<div
						class={[
							"w-1.5 h-1.5 rounded-full",
							i === 0 ? "bg-brand-cyan animate-ping" : "bg-brand-purple",
						]}
					></div>
				</div>

				<div class="glass-card rounded-2xl p-6 border-white/20 spotlight-card">
					<div
						class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1.5"
					>
						<div>
							<h3 class="text-xl font-bold text-slate-900 dark:text-white">
								{job.role}
							</h3>
							<p
								class="text-sm font-semibold text-brand-purple dark:text-brand-cyan"
							>
								{@render company(job.company, job.org)}
							</p>
						</div>
						<span
							class="text-xs font-semibold px-3 py-1 rounded-full bg-brand-purple/10 text-brand-purple dark:text-brand-cyan border border-brand-cyan/20"
						>
							{job.period}
						</span>
					</div>
					{#if job.highlight}
						<p class="mt-3 text-sm italic text-slate-500 dark:text-slate-400">
							Highlight project:
							<a
								href="#{projectId(job.highlight)}"
								class="interactive-element underline underline-offset-4 text-brand-purple dark:text-brand-cyan"
								>{job.highlight}</a
							>
						</p>
					{/if}
					<ul
						class="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400 list-disc list-outside pl-5"
					>
						{#each job.bullets as bullet}
							<li>{bullet}</li>
						{/each}
					</ul>
					<div class="mt-4 flex flex-wrap gap-1.5">
						{#each job.tags as name}
							{@render tag(
								name,
								"text-[11px] font-mono px-2 py-0.5 rounded bg-black/5 dark:bg-white/5 text-slate-500 dark:text-slate-300 border border-white/10",
							)}
						{/each}
					</div>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- Projects Showcase Grid -->
<section
	id="projects"
	class="py-12 border-t border-white/10 dark:border-white/5"
>
	<div class="text-center mb-12 reveal-on-scroll">
		<h2
			class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
		>
			Highlight Projects
		</h2>
		<p class="mt-2 text-slate-500 dark:text-slate-400">
			Sport analytics, payments, education and image processing
		</p>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
		{#each projects as project}
			<div
				id={projectId(project.title)}
				class="scroll-mt-24 glass-card rounded-2xl p-6 border-white/20 spotlight-card flex flex-col justify-between reveal-on-scroll"
			>
				<div>
					<div class="flex justify-between items-start gap-1">
						<h3 class="text-lg font-bold text-slate-900 dark:text-white">
							{#if projectLinks[project.title]}
								<a
									href={projectLinks[project.title]}
									target="_blank"
									rel="noopener noreferrer"
									class="interactive-element underline underline-offset-4"
									>{project.title}</a
								>
							{:else}
								{project.title}
							{/if}
						</h3>
						<span class="text-[10px] font-semibold text-slate-400 shrink-0"
							>{project.period}</span
						>
					</div>
					<p
						class="text-xs font-semibold text-brand-purple dark:text-brand-cyan"
					>
						<!-- Refers back to the work experience entry, if there is one -->
						{#if jobs.some((job) => job.org === project.org)}
							<a
								href="#{jobId(project.org)}"
								class="interactive-element underline underline-offset-4"
								>{project.org}</a
							>
						{:else}
							{project.org}
						{/if}
					</p>
					<p class="mt-2 text-xs text-slate-500 dark:text-slate-400">
						{project.desc}
					</p>

					<ul
						class="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-400 list-disc list-outside pl-4"
					>
						{#each project.responsibilities as resp}
							<li>{resp}</li>
						{/each}
					</ul>
				</div>

				<div class="mt-6 flex flex-wrap gap-1">
					{#each project.tags as name}
						{@render tag(
							name,
							"text-[9px] font-mono px-2 py-0.5 rounded bg-brand-cyan/5 text-brand-cyan dark:text-brand-cyan border border-brand-cyan/10",
						)}
					{/each}
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- Skills Catalog -->
<section id="skills" class="py-12 border-t border-white/10 dark:border-white/5">
	<div class="text-center mb-12 reveal-on-scroll">
		<h2
			class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
		>
			Skills Catalog
		</h2>
		<p class="mt-2 text-slate-500 dark:text-slate-400">
			Core technologies and architectural competencies
		</p>
	</div>

	<div class="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
		{#each skillGroups as group}
			<div
				class="glass-panel rounded-2xl p-6 border-white/20 spotlight-card reveal-on-scroll"
			>
				<h3
					class="text-md font-bold text-slate-900 dark:text-slate-100 border-b border-white/10 dark:border-white/5 pb-2 mb-4"
				>
					{group.category}
				</h3>
				<div class="flex flex-wrap gap-2">
					{#each group.items as skill}
						{@render tag(
							skill,
							"text-xs px-3 py-1.5 rounded-full bg-white/40 dark:bg-slate-950/20 text-slate-700 dark:text-slate-200 font-semibold border border-white/15 dark:border-white/5 shadow-sm transition-all hover:border-brand-cyan/30 hover:scale-105 duration-200",
						)}
					{/each}
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- Career Goal -->
<section
	id="career-goal"
	class="py-12 border-t border-white/10 dark:border-white/5"
>
	<div class="text-center mb-12 reveal-on-scroll">
		<h2
			class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
		>
			Career Goal: Solution Architect
		</h2>
	</div>

	<div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
		{#each careerGoals as item}
			<div
				class="glass-card rounded-2xl p-6 border-white/20 spotlight-card reveal-on-scroll"
			>
				<h3
					class="text-sm font-bold text-brand-purple dark:text-brand-cyan mb-2"
				>
					{item.term}
				</h3>
				<p class="text-sm text-slate-600 dark:text-slate-400">{item.goal}</p>
			</div>
		{/each}
	</div>
</section>

<!-- Education & Certifications -->
<section
	id="education"
	class="py-12 border-t border-white/10 dark:border-white/5"
>
	<div class="text-center mb-12 reveal-on-scroll">
		<h2
			class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
		>
			Education & Certifications
		</h2>
	</div>

	<div
		class="glass-panel rounded-2xl p-6 border-white/20 spotlight-card max-w-4xl mx-auto space-y-4 text-sm text-slate-600 dark:text-slate-400 reveal-on-scroll"
	>
		<div>
			<div class="flex flex-col sm:flex-row justify-between gap-1">
				<h3 class="font-bold text-slate-900 dark:text-white">
					National Economics University – Information Technology
				</h3>
				<span class="text-xs font-semibold shrink-0">2019 – 2023</span>
			</div>
			<p>GPA: 3.3/4.0</p>
		</div>
		<p>
			<strong class="text-slate-900 dark:text-white">English:</strong> Aptis B2 (CEFR),
			British Council, May 2023: comfortable reading technical docs and working with
			international clients
		</p>
	</div>
</section>
