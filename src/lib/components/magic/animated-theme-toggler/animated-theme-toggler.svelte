<script lang="ts">
	import { onMount } from "svelte";
	import { Moon, Sun } from "@lucide/svelte";
	import { cn } from "#lib/utils.js";
	import { toggleMode, mode } from "mode-watcher";

	interface AnimatedThemeTogglerProps {
		class?: string;
		duration?: number;
	}

	let {
		class: className,
		duration = 400,
		...props
	}: AnimatedThemeTogglerProps = $props();

	let isDark = $state(false);
	let buttonRef: HTMLButtonElement | null = $state(null);

	onMount(() => {
		const updateTheme = () => {
			isDark =
				mode.current === "dark" || document.documentElement.classList.contains("dark");
		};

		updateTheme();

		const observer = new MutationObserver(updateTheme);
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class"],
		});

		return () => observer.disconnect();
	});

	const toggleTheme = async () => {
		if (!buttonRef) return;

		// Check if View Transition API is supported
		if (
			!document.startViewTransition ||
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			// No View Transition API, or the visitor asked for less motion
			toggleMode();
			return;
		}

		await document.startViewTransition(() => {
			toggleMode();
		}).ready;

		const { top, left, width, height } = buttonRef.getBoundingClientRect();
		const x = left + width / 2;
		const y = top + height / 2;
		const maxRadius = Math.hypot(
			Math.max(left, window.innerWidth - left),
			Math.max(top, window.innerHeight - top),
		);

		document.documentElement.animate(
			{
				clipPath: [
					`circle(0px at ${x}px ${y}px)`,
					`circle(${maxRadius}px at ${x}px ${y}px)`,
				],
			},
			{
				duration,
				easing: "ease-in-out",
				pseudoElement: "::view-transition-new(root)",
			},
		);
	};
</script>

<button
	bind:this={buttonRef}
	type="button"
	onclick={toggleTheme}
	class={cn(className)}
	{...props}
>
	{#if isDark}
		<Sun />
	{:else}
		<Moon />
	{/if}
	<span class="sr-only">Toggle theme</span>
</button>
