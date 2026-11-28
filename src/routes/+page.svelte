<script lang="ts">
	import { Download, ExternalLink, Mail, MapPin, Phone } from "@lucide/svelte";
	import AuroraText from "#lib/components/magic/aurora-text/aurora-text.svelte";
	import { companyLinks, projectLinks, techLinks } from "#lib/links.js";
	import { onMount } from "svelte";
	import FlowDiagram from "#lib/FlowDiagram.svelte";
	import { tilt } from "#lib/tilt.js";

	// Shared text styles, readable in both themes
	const strong = "text-slate-900 dark:text-white";
	const body = "text-slate-700 dark:text-slate-300";
	const muted = "text-slate-600 dark:text-slate-400";
	const accent = "text-violet-700 dark:text-brand-cyan";
	const heading = `mb-5 text-2xl md:text-3xl font-bold tracking-tight text-balance ${strong}`;
	const section =
		"max-w-4xl mx-auto py-8 md:py-10 border-t border-slate-200 dark:border-white/10 scroll-mt-20";
	const contact =
		"interactive-element inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline";

	// Accent per card, cycling through the brand palette
	const accents = ["fx-cyan", "fx-purple", "fx-pink"];
	const marks: Record<string, string> = {
		Lyrax: "LY",
		Swantech: "SW",
		"Song Phan": "SP",
		"CMC Global": "CMC",
	};

	// How each highlight project works, drawn from its own description
	const diagrams: Record<string, { kind?: "set"; steps: string[] }> = {
		"Sport Analysis Platform": {
			steps: ["Match events", "SQS", "Lambda", "DynamoDB"],
		},
		"Online Payment (Boost Malaysia)": {
			steps: ["Payment link", "Paynet · Gkash", "Merchant wallet"],
		},
		"Academy School Management": {
			kind: "set",
			steps: ["Training", "Question bank", "Student portal", "Records"],
		},
		"Order Image Processing Service": {
			steps: ["Order", "NATS queue", "Rust pipeline", "Watermark"],
		},
	};

	// Timeline progress. Starts complete so it is whole without JavaScript and in print.
	let timeline = $state<HTMLElement | null>(null);
	let progress = $state(1);
	let reached = $state(Number.POSITIVE_INFINITY);

	onMount(() => {
		let ticking = false;
		const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const handleScroll = () => {
			if (ticking || still) return;
			ticking = true;
			window.requestAnimationFrame(() => {
				ticking = false;
				if (!timeline) return;
				// The line fills down to a point just below the middle of the screen
				const line = window.innerHeight * 0.6;
				const rect = timeline.getBoundingClientRect();
				progress = Math.min(Math.max((line - rect.top) / rect.height, 0), 1);
				reached = [...timeline.querySelectorAll(".tl-node")].filter(
					(node) => node.getBoundingClientRect().top < line,
				).length;
			});
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		window.addEventListener("resize", handleScroll);
		handleScroll();

		// A printed page should include the collapsed project details
		const openDetails = () =>
			document
				.querySelectorAll("details.project-details")
				.forEach((el) => el.setAttribute("open", ""));
		window.addEventListener("beforeprint", openDetails);

		return () => {
			window.removeEventListener("scroll", handleScroll);
			window.removeEventListener("resize", handleScroll);
			window.removeEventListener("beforeprint", openDetails);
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

<!-- A tool or technology name; only the Skills section links these to official sites -->
{#snippet chip(name: string)}
	<li
		class="fx-chip px-2 py-0.5 text-xs text-slate-700 dark:text-slate-200"
	>
		{name}
	</li>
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
<section id="about" class="max-w-4xl mx-auto py-6 md:py-12 scroll-mt-24">
	<h1
		class="text-4xl md:text-6xl font-extrabold tracking-tight text-balance text-slate-900 dark:text-white leading-tight pb-1"
	>
		<AuroraText>Bui Thanh Luan (Lucas)</AuroraText>
	</h1>

	<p class="mt-2 text-xl md:text-2xl font-semibold {accent}">
		Software Engineer
	</p>

	<p class="mt-4 max-w-[62ch] text-base md:text-lg leading-relaxed {body}">
		4+ years building production backend systems in <strong
			>Node.js/TypeScript</strong
		>
		and <strong>Go</strong>, including high-concurrency, event-driven services on
		Kubernetes and AWS. Led <span class="whitespace-nowrap">3-person</span> backend
		teams at two companies.
	</p>

	<div class="mt-6 flex flex-wrap items-center gap-3 text-sm font-medium {body}">
		<a
			href="/BuiThanhLuan_CV.pdf"
			download
			class="print:hidden interactive-element inline-flex min-h-11 items-center gap-2 rounded-full bg-violet-700 px-5 font-semibold text-white hover:bg-violet-800"
		>
			<Download class="w-4 h-4" aria-hidden="true" />
			Download CV (PDF)
		</a>
		<a href="mailto:luanbt21@gmail.com" class={contact}>
			<Mail class="w-4 h-4" aria-hidden="true" />
			luanbt21@gmail.com
		</a>
		<a href="tel:0966006367" class={contact}>
			<Phone class="w-4 h-4" aria-hidden="true" />
			0966006367
		</a>
		<a
			href="https://github.com/luanbt21"
			target="_blank"
			rel="noopener noreferrer"
			class={contact}
		>
			<svg
				class="w-4 h-4"
				fill="currentColor"
				viewBox="0 0 24 24"
				aria-hidden="true"
			>
				<path
					fill-rule="evenodd"
					d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z"
					clip-rule="evenodd"
				/>
			</svg>
			github.com/luanbt21
		</a>
		<span class="inline-flex min-h-11 items-center gap-2">
			<MapPin class="w-4 h-4" aria-hidden="true" />
			Hanoi, Vietnam
		</span>
	</div>
</section>

<!-- Work Experience (Timeline) Section -->
<section id="experience" class={section}>
	<h2 class={heading}>Work Experience</h2>

	<div
		id="experience-timeline"
		bind:this={timeline}
		class="relative pl-12 md:pl-20 print:pl-0"
		style:--progress={progress}
	>
		<!-- Rail, filled as you scroll -->
		<div
			class="print:hidden absolute left-[1.0625rem] md:left-[1.3125rem] top-2 bottom-2 w-0.5"
			aria-hidden="true"
		>
			<div class="absolute inset-0 bg-slate-200 dark:bg-white/10"></div>
			<div class="tl-fill absolute inset-0"></div>
			<div
				class="tl-head absolute -left-[5px] -mt-1.5 h-3 w-3 rounded-full bg-white"
			></div>
		</div>

		{#each jobs as job, i}
			<div
				id={jobId(job.org)}
				class="{accents[i % accents.length]} scroll-mt-24 relative mb-10 last:mb-0"
			>
				<div
					class="tl-node print:hidden absolute -left-12 md:-left-20 top-4 grid h-9 w-9 md:h-11 md:w-11 place-items-center text-xs font-extrabold"
					data-reached={i < reached}
					aria-hidden="true"
				>
					{marks[job.org]}
				</div>
				<div
					class="tl-link print:hidden absolute -left-3 md:-left-9 top-[2.0625rem] md:top-[2.3125rem] h-0.5 w-3 md:w-9"
					aria-hidden="true"
				></div>

				<div class="fx-rise">
					<div class="fx-card spotlight-card">
						<div
							class="fx-band flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-5 md:px-6"
						>
							<div>
								<h3 class="text-lg md:text-xl font-bold {strong}">
									{job.role}
								</h3>
								<p class="fx-text text-sm font-bold">
									{@render company(job.company, job.org)}
								</p>
							</div>
							<p
								class="fx-chip shrink-0 self-start sm:self-center px-3 py-1.5 text-sm font-bold tabular-nums {strong}"
							>
								{job.period}
							</p>
						</div>
						<div class="p-5 md:px-6">
							{#if job.highlight}
								<p class="mb-3 text-sm {muted}">
									Highlight project:
									<a
										href="#{projectId(job.highlight)}"
										class="fx-text interactive-element font-semibold underline underline-offset-4"
										>{job.highlight}</a
									>
								</p>
							{/if}
							<ul
								class="fx-list max-w-[68ch] space-y-2 text-sm leading-relaxed list-disc list-outside pl-5 {body}"
							>
								{#each job.bullets as bullet}
									<li>{bullet}</li>
								{/each}
							</ul>
							<ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
								{#each job.tags as name}
									{@render chip(name)}
								{/each}
							</ul>
						</div>
					</div>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- Highlight Projects -->
<section id="projects" class={section}>
	<h2 class={heading}>Highlight Projects</h2>

	<div class="grid grid-cols-1 md:grid-cols-2 items-start gap-5">
		{#each projects as project, i}
			{@const diagram = diagrams[project.title]}
			<div
				id={projectId(project.title)}
				class="{accents[i % accents.length]} fx-rise scroll-mt-24"
			>
				<article class="fx-card spotlight-card" use:tilt>
					{#if diagram}
						<div class="fx-band flex min-h-32 items-center p-4 {strong}">
							<FlowDiagram steps={diagram.steps} kind={diagram.kind} />
						</div>
					{/if}
					<div class="p-5">
						<h3 class="text-lg font-bold {strong}">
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
						<p class="mt-1 text-sm {muted}">
							<span class="fx-text font-bold">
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
							</span>
							· {project.period}
						</p>
						<p class="mt-2 text-sm leading-relaxed {body}">{project.desc}</p>

						<details class="project-details mt-1">
							<summary
								class="interactive-element min-h-11 cursor-pointer content-center text-sm font-bold fx-text"
							>
								What I built
							</summary>
							<ul
								class="fx-list mb-3 space-y-2 text-sm leading-relaxed list-disc list-outside pl-5 {body}"
							>
								{#each project.responsibilities as resp}
									<li>{resp}</li>
								{/each}
							</ul>
						</details>

						<ul class="flex flex-wrap gap-1.5" aria-label="Technologies">
							{#each project.tags as name}
								{@render chip(name)}
							{/each}
						</ul>
					</div>
				</article>
			</div>
		{/each}
	</div>
</section>

<!-- Side Project -->
<section id="side-project" class={section}>
	<h2 class={heading}>Side Project</h2>

	<div class="fx-purple fx-rise">
		<div
			class="fx-card spotlight-card grid items-center gap-6 p-5 md:grid-cols-[1fr_16rem] md:p-6"
			use:tilt
		>
			<div>
				<h3 class="text-lg md:text-xl font-bold {strong}">
			Interactive Family Tree Mapping
		</h3>
		<p class="mt-2 max-w-[68ch] text-sm leading-relaxed {body}">
			A web app for mapping and browsing large family trees, with search that
			jumps straight to a person and connecting lines drawn in SVG.
		</p>
		<ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
			{#each sideProjectTags as name}
				{@render chip(name)}
			{/each}
		</ul>
		<a
			href="https://family-tree.luanbt.com/"
			target="_blank"
			rel="noopener noreferrer"
			class="interactive-element mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-linear-to-r from-cyan-800 to-violet-700 px-5 text-sm font-semibold text-white print:bg-none print:px-0 print:text-black"
		>
			Visit family-tree.luanbt.com
			<ExternalLink class="w-4 h-4" aria-hidden="true" />
		</a>
			</div>

			<!-- Illustration of a family tree, with no real people in it -->
			<div class="fx-band p-3" aria-hidden="true">
				<svg class="w-full" viewBox="0 0 240 150" fill="none">
					<g class="tree-lines" stroke="var(--fx)" stroke-width="2">
						<path pathLength="100" d="M120 30V52H62V70" />
						<path pathLength="100" d="M120 30V52H178V70" />
						<path pathLength="100" d="M62 88V104H32V120" />
						<path pathLength="100" d="M62 88V104H92V120" />
						<path pathLength="100" d="M178 88V104H148V120" />
						<path pathLength="100" d="M178 88V104H208V120" />
					</g>
					<g fill="var(--card-solid)" stroke="var(--fx)" stroke-width="2">
						<rect x="96" y="10" width="48" height="20" />
						<rect x="40" y="70" width="44" height="18" />
						<rect x="156" y="70" width="44" height="18" />
						<rect x="14" y="120" width="36" height="16" />
						<rect x="74" y="120" width="36" height="16" />
						<rect x="130" y="120" width="36" height="16" />
						<rect x="190" y="120" width="36" height="16" />
					</g>
				</svg>
			</div>
		</div>
	</div>
</section>

<!-- Skills: the one place where each tool links to its official site -->
<section id="skills" class={section}>
	<h2 class={heading}>Skills</h2>

	<dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
		{#each skillGroups as group}
			<div>
				<dt class="font-bold {strong}">{group.category}</dt>
				<dd class="mt-1 text-sm leading-7 {body}">
					{#each group.items as skill, i}
						{#if techLinks[skill]}<a
								href={techLinks[skill]}
								target="_blank"
								rel="noopener noreferrer"
								class="interactive-element underline decoration-slate-400 underline-offset-4 hover:decoration-current"
								>{skill}</a
							>{:else}{skill}{/if}{i < group.items.length - 1 ? ", " : ""}
					{/each}
				</dd>
			</div>
		{/each}
	</dl>
</section>

<!-- Career Goal -->
<section id="career-goal" class={section}>
	<h2 class={heading}>Career Goal: Solution Architect</h2>

	<dl class="space-y-3 text-sm leading-relaxed {body}">
		{#each careerGoals as item}
			<div class="sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
				<dt class="font-bold {strong}">{item.term}</dt>
				<dd class="max-w-[68ch]">{item.goal}</dd>
			</div>
		{/each}
	</dl>
</section>

<!-- Education & Certifications -->
<section id="education" class={section}>
	<h2 class={heading}>Education & Certifications</h2>

	<div class="space-y-3 text-sm leading-relaxed {body}">
		<div>
			<h3 class="font-bold {strong}">
				National Economics University – Information Technology
			</h3>
			<p>2019 – 2023 · GPA: 3.3/4.0</p>
		</div>
		<p class="max-w-[68ch]">
			<strong class={strong}>English:</strong> Aptis B2 (CEFR), British Council,
			May 2023: comfortable reading technical docs and working with international
			clients
		</p>
	</div>
</section>
