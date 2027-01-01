<script lang="ts">
	import { MessageCircle, Send, Sparkles, X } from '@lucide/svelte';

	interface ResumeCitation {
		title: string;
		source: string;
	}

	interface ChatMessage {
		role: 'assistant' | 'user';
		content: string;
		sources?: ResumeCitation[];
	}

	const suggestions = [
		'What did Jhustiene do at the bank?',
		'What AML experience does he have?',
		'What accounting credentials has he earned?'
	];

	let open = $state(false);
	let draft = $state('');
	let pending = $state(false);
	let messages = $state<ChatMessage[]>([
		{
			role: 'assistant',
			content: 'Hi! Ask me about Jhustiene’s experience, education, skills, or credentials.'
		}
	]);
	let messageList = $state<HTMLDivElement>();
	let input = $state<HTMLInputElement>();
	let toggleButton = $state<HTMLButtonElement>();

	$effect(() => {
		messages.length;
		if (messageList) messageList.scrollTop = messageList.scrollHeight;
	});

	function isRecord(value: unknown): value is Record<string, unknown> {
		return typeof value === 'object' && value !== null;
	}

	async function sendMessage(question = draft) {
		const content = question.trim();
		if (!content || pending) return;

		messages = [...messages, { role: 'user', content }];
		draft = '';
		pending = true;

		try {
			const response = await fetch('/api/resume-chat', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ question: content })
			});
			const payload: unknown = await response.json();

			if (!isRecord(payload)) throw new Error('The resume assistant returned an invalid response.');
			if (!response.ok) {
				throw new Error(
					typeof payload.error === 'string'
						? payload.error
						: 'The resume assistant could not answer right now. Please try again.'
				);
			}
			if (typeof payload.answer !== 'string') {
				throw new Error('The resume assistant returned an invalid answer.');
			}

			const sources = Array.isArray(payload.sources)
				? payload.sources.filter(
						(source): source is ResumeCitation =>
							isRecord(source) &&
							typeof source.title === 'string' &&
							typeof source.source === 'string'
					)
				: [];
			messages = [...messages, { role: 'assistant', content: payload.answer, sources }];
		} catch (error) {
			messages = [
				...messages,
				{
					role: 'assistant',
					content:
						error instanceof Error
							? error.message
							: 'The resume assistant could not connect. Please try again.'
				}
			];
		} finally {
			pending = false;
		}
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && open) {
			open = false;
			toggleButton?.focus();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="fixed right-5 bottom-5 z-[60] sm:right-8 sm:bottom-8">
	{#if open}
		<dialog
			open
			id="resume-chat"
			aria-labelledby="resume-chat-title"
			class="static m-0 mb-3 flex h-[min(34rem,calc(100dvh-7rem))] w-[min(24rem,calc(100vw-2.5rem))] max-h-none max-w-none flex-col overflow-hidden border border-[var(--color-rule-strong)] bg-[var(--color-canvas)] p-0 shadow-2xl shadow-black/50"
		>
			<header class="flex items-center justify-between border-b border-[var(--color-rule)] bg-[var(--color-surface)] px-4 py-3">
				<div class="flex items-center gap-3">
					<span class="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-cobalt-soft)] text-[var(--color-cobalt)]">
						<Sparkles class="h-4 w-4" aria-hidden="true" />
					</span>
					<div>
						<h2 id="resume-chat-title" class="text-sm font-medium text-[var(--color-ink)]">Resume assistant</h2>
						<p class="font-mono text-[10px] text-[var(--color-ink-muted)]">GROUNDED IN RESUME DATA</p>
					</div>
				</div>
				<button
					type="button"
					onclick={() => (open = false)}
					aria-label="Close resume assistant"
					class="rounded-sm p-2 text-[var(--color-ink-secondary)] transition hover:bg-[var(--color-rule)] hover:text-[var(--color-ink)]"
				>
					<X class="h-4 w-4" aria-hidden="true" />
				</button>
			</header>

			<div bind:this={messageList} class="min-h-0 flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
				{#each messages as message, index (`${index}-${message.role}`)}
					<div class={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
						<div class={message.role === 'user'
							? 'max-w-[88%] bg-[var(--color-cobalt)] px-3 py-2 text-sm leading-relaxed text-white'
							: 'max-w-[94%] space-y-2 text-sm leading-relaxed text-[var(--color-ink-body)]'}>
							<p>{message.content}</p>
							{#if message.sources?.length}
								{#each message.sources as source (source.title)}
									<article class="border-l-2 border-[var(--color-cobalt)] bg-[var(--color-surface)] px-3 py-2">
										<h3 class="text-xs font-medium text-[var(--color-ink)]">{source.title}</h3>
										<p class="mt-2 font-mono text-[10px] text-[var(--color-ink-muted)]">{source.source}</p>
									</article>
								{/each}
							{/if}
						</div>
					</div>
				{/each}
				{#if messages.length === 1}
					<div class="space-y-2 pt-1">
						<p class="font-mono text-[10px] tracking-wide text-[var(--color-ink-muted)] uppercase">Try asking</p>
						{#each suggestions as suggestion (suggestion)}
							<button
								type="button"
								onclick={() => sendMessage(suggestion)}
								disabled={pending}
								class="block w-full border border-[var(--color-rule)] px-3 py-2 text-left text-xs text-[var(--color-ink-secondary)] transition hover:border-[var(--color-cobalt)] hover:text-[var(--color-ink)]"
							>
								{suggestion}
							</button>
						{/each}
					</div>
				{/if}
				{#if pending}
					<p class="text-xs text-[var(--color-ink-muted)]" role="status">Searching the resume and preparing an answer…</p>
				{/if}
			</div>

			<form
				class="flex items-center gap-2 border-t border-[var(--color-rule)] p-3"
				onsubmit={(event) => {
					event.preventDefault();
					sendMessage();
				}}
			>
				<input
					bind:this={input}
					bind:value={draft}
					disabled={pending}
					aria-label="Ask about the resume"
					placeholder="Ask about the resume..."
					autocomplete="off"
					class="min-w-0 flex-1 bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none"
				/>
				<button
					type="submit"
					disabled={pending || !draft.trim()}
					aria-label="Send message"
					class="flex h-9 w-9 shrink-0 items-center justify-center bg-[var(--color-cobalt)] text-white transition hover:bg-[var(--color-cobalt-hover)] disabled:cursor-not-allowed disabled:opacity-40"
				>
					<Send class="h-4 w-4" aria-hidden="true" />
				</button>
			</form>
		</dialog>
	{/if}

	<button
		bind:this={toggleButton}
		type="button"
		onclick={() => {
			open = !open;
			if (open) requestAnimationFrame(() => input?.focus());
		}}
		aria-expanded={open}
		aria-controls="resume-chat"
		aria-label={open ? 'Close resume assistant' : 'Ask about my resume'}
		class="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-cobalt)] text-white shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:bg-[var(--color-cobalt-hover)]"
	>
		{#if open}
			<X class="h-6 w-6" aria-hidden="true" />
		{:else}
			<MessageCircle class="h-6 w-6" aria-hidden="true" />
		{/if}
	</button>
</div>
