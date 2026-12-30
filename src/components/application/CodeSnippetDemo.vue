<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from "vue";
import Icon from "@/components/foundations/Icon.vue";

type SnippetKey = "mongoose" | "tailwind" | "html";
type TokenType = "comment" | "keyword" | "identifier" | "plain";

interface CodeToken {
  type: TokenType;
  text: string;
}

interface SnippetDefinition {
  key: SnippetKey;
  label: string;
  language: string;
  raw: string;
  lines: CodeToken[][];
}

const TOKEN_CLASSES: Record<TokenType, string> = {
  comment: "text-green-700",
  keyword: "text-pink-700",
  identifier: "text-blue-700",
  plain: "",
};

const SNIPPETS: SnippetDefinition[] = [
  {
    key: "mongoose",
    label: "Mongoose",
    language: "Mongoose",
    raw: `// Mongoose schema
import mongoose, { Schema } from 'untitled'

export const collection = 'Design'

const schema = new Schema({
  name: { type: String, required: true },
  description: { type: String }
}, { timestamps: true })

export default untitled.model(collection, schema, collection)`,
    lines: [
      [{ type: "comment", text: "// Mongoose schema" }],
      [
        { type: "keyword", text: "import" },
        { type: "plain", text: " " },
        { type: "identifier", text: "mongoose" },
        { type: "plain", text: ", { " },
        { type: "identifier", text: "Schema" },
        { type: "plain", text: " } " },
        { type: "keyword", text: "from" },
        { type: "plain", text: " 'untitled'" },
      ],
      [],
      [
        { type: "keyword", text: "export const" },
        { type: "plain", text: " " },
        { type: "identifier", text: "collection" },
        { type: "plain", text: " = 'Design'" },
      ],
      [],
      [
        { type: "keyword", text: "const" },
        { type: "plain", text: " " },
        { type: "identifier", text: "schema" },
        { type: "plain", text: " = " },
        { type: "keyword", text: "new" },
        { type: "plain", text: " Schema({" },
      ],
      [
        { type: "plain", text: "  " },
        { type: "identifier", text: "name" },
        { type: "plain", text: ": { " },
        { type: "identifier", text: "type" },
        { type: "plain", text: ": String, " },
        { type: "identifier", text: "required" },
        { type: "plain", text: ": true }," },
      ],
      [
        { type: "plain", text: "  " },
        { type: "identifier", text: "description" },
        { type: "plain", text: ": { " },
        { type: "identifier", text: "type" },
        { type: "plain", text: ": String }" },
      ],
      [
        { type: "plain", text: "}, { " },
        { type: "identifier", text: "timestamps" },
        { type: "plain", text: ": true })" },
      ],
      [],
      [
        { type: "keyword", text: "export default" },
        { type: "plain", text: " untitled.model(" },
        { type: "identifier", text: "collection" },
        { type: "plain", text: ", " },
        { type: "identifier", text: "schema" },
        { type: "plain", text: ", " },
        { type: "identifier", text: "collection" },
        { type: "plain", text: ")" },
      ],
    ],
  },
  {
    key: "tailwind",
    label: "Tailwind v4",
    language: "CSS",
    raw: `/* Tailwind v4 theme tokens */
@import "tailwindcss";

@theme {
  --font-mono: "Roboto Mono", ui-monospace, monospace;
  --color-brand-600: #7f56d9;
  --radius-xl: 0.75rem;
}`,
    lines: [
      [{ type: "comment", text: "/* Tailwind v4 theme tokens */" }],
      [
        { type: "keyword", text: "@import" },
        { type: "plain", text: ' "tailwindcss";' },
      ],
      [],
      [
        { type: "keyword", text: "@theme" },
        { type: "plain", text: " {" },
      ],
      [
        { type: "plain", text: "  " },
        { type: "identifier", text: "--font-mono" },
        { type: "plain", text: ': "Roboto Mono", ui-monospace, monospace;' },
      ],
      [
        { type: "plain", text: "  " },
        { type: "identifier", text: "--color-brand-600" },
        { type: "plain", text: ": #7f56d9;" },
      ],
      [
        { type: "plain", text: "  " },
        { type: "identifier", text: "--radius-xl" },
        { type: "plain", text: ": 0.75rem;" },
      ],
      [{ type: "plain", text: "}" }],
    ],
  },
  {
    key: "html",
    label: "HTML",
    language: "HTML",
    raw: `<!-- Invoker Commands copy button -->
<button type="button" command="--copy" commandfor="snippet">
  Copy code
</button>

<span role="status"></span>
<pre><code id="snippet">...</code></pre>`,
    lines: [
      [{ type: "comment", text: "<!-- Invoker Commands copy button -->" }],
      [
        { type: "keyword", text: "<button" },
        { type: "plain", text: " " },
        { type: "identifier", text: "type" },
        { type: "plain", text: '="button" ' },
        { type: "identifier", text: "command" },
        { type: "plain", text: '="--copy" ' },
        { type: "identifier", text: "commandfor" },
        { type: "plain", text: '="snippet"' },
        { type: "keyword", text: ">" },
      ],
      [{ type: "plain", text: "  Copy code" }],
      [{ type: "keyword", text: "</button>" }],
      [],
      [
        { type: "keyword", text: "<span" },
        { type: "plain", text: " " },
        { type: "identifier", text: "role" },
        { type: "plain", text: '="status"' },
        { type: "keyword", text: "></span>" },
      ],
      [
        { type: "keyword", text: "<pre><code" },
        { type: "plain", text: " " },
        { type: "identifier", text: "id" },
        { type: "plain", text: '="snippet"' },
        { type: "keyword", text: ">" },
        { type: "plain", text: "..." },
        { type: "keyword", text: "</code></pre>" },
      ],
    ],
  },
];

const activeKey = ref<SnippetKey>("mongoose");
const showLineNumbers = ref(true);
const isExpanded = ref(false);
const copyState = ref<"idle" | "copied" | "failed">("idle");
const copyMessage = ref("");
let lastAnnouncement = "";
let copyTimer: ReturnType<typeof setTimeout> | null = null;

const activeSnippet = computed<SnippetDefinition>(
  () => SNIPPETS.find((item) => item.key === activeKey.value) ?? SNIPPETS[0]
);

function clearCopyFeedback(): void {
  if (copyTimer !== null) {
    clearTimeout(copyTimer);
    copyTimer = null;
  }
  copyState.value = "idle";
  copyMessage.value = "";
}

function selectSnippet(key: SnippetKey): void {
  if (activeKey.value === key) return;
  activeKey.value = key;
  clearCopyFeedback();
}

function toggleLineNumbers(): void {
  showLineNumbers.value = !showLineNumbers.value;
}

function toggleExpand(): void {
  isExpanded.value = !isExpanded.value;
}

function legacyCopyText(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

async function reportCopyStatus(ok: boolean): Promise<void> {
  clearCopyFeedback();
  let message = ok ? "Copied" : "Copy failed";
  if (message === lastAnnouncement) message += "\u00A0";
  lastAnnouncement = message;

  await nextTick();
  copyState.value = ok ? "copied" : "failed";
  copyMessage.value = message;

  copyTimer = setTimeout(() => {
    copyState.value = "idle";
    copyMessage.value = "";
    copyTimer = null;
  }, 2000);
}

async function handleCopy(): Promise<void> {
  const text = activeSnippet.value.raw;
  if (!text) return;
  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error("Clipboard API unavailable");
    }
    await navigator.clipboard.writeText(text);
    await reportCopyStatus(true);
  } catch {
    await reportCopyStatus(legacyCopyText(text));
  }
}

onBeforeUnmount(() => {
  clearCopyFeedback();
});
</script>

<template>
  <div class="flex min-w-0 flex-col gap-4" data-demo-code-scope>
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-3">
        <div
          class="btn-group btn-group-sm"
          role="group"
          aria-label="Code language"
        >
          <button
            v-for="tab in SNIPPETS"
            :key="tab.key"
            type="button"
            class="btn-group-item focus-visible:outline-none focus-visible:focus-ring"
            :class="{ 'is-active': activeKey === tab.key }"
            :aria-pressed="activeKey === tab.key"
            @click="selectSnippet(tab.key)"
          >
            {{ tab.label }}
          </button>
        </div>

        <button
          type="button"
          class="btn btn-secondary btn-sm focus-visible:outline-none focus-visible:focus-ring"
          :aria-pressed="showLineNumbers"
          @click="toggleLineNumbers"
        >
          {{ showLineNumbers ? "Hide line numbers" : "Show line numbers" }}
        </button>
      </div>

      <span class="font-mono text-xs font-medium text-neutral-500">
        {{ activeSnippet.language }} · {{ activeSnippet.lines.length }} lines
      </span>
    </div>

    <div class="min-w-0 rounded-xl border border-neutral-200/80 bg-neutral-50 p-4 sm:p-6">
      <div
        class="flex w-full min-w-0 items-stretch overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all"
        :class="isExpanded ? 'max-w-full' : 'max-w-[720px]'"
        data-demo-code-card
      >
        <div
          v-show="showLineNumbers"
          class="shrink-0 select-none border-r border-neutral-200 bg-neutral-50 px-4 py-5 text-right font-mono text-sm font-bold leading-6 text-neutral-500 tabular-nums"
          aria-hidden="true"
          data-demo-code-gutter
        >
          <div v-for="n in activeSnippet.lines.length" :key="n">{{ n }}</div>
        </div>

        <div class="relative min-w-0 flex-1 p-5">
          <div
            class="absolute right-3 top-3 z-10 flex items-center gap-1"
            role="toolbar"
            aria-label="Code snippet actions"
          >
            <button
              type="button"
              class="btn btn-tertiary btn-icon-sm min-h-6 min-w-6 text-neutral-400 hover:text-neutral-600 focus-visible:outline-none focus-visible:focus-ring"
              :aria-expanded="isExpanded"
              :aria-label="isExpanded ? 'Collapse code snippet' : 'Expand code snippet'"
              data-demo-code-expand
              @click="toggleExpand"
            >
              <svg
                v-show="!isExpanded"
                class="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                data-expand-icon="expand"
                aria-hidden="true"
              >
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </svg>
              <svg
                v-show="isExpanded"
                class="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                data-expand-icon="collapse"
                aria-hidden="true"
              >
                <path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7" />
              </svg>
            </button>

            <span class="relative inline-flex items-center">
              <button
                type="button"
                class="btn btn-tertiary btn-icon-sm min-h-6 min-w-6 text-neutral-400 hover:text-neutral-600 focus-visible:outline-none focus-visible:focus-ring"
                aria-label="Copy code"
                data-copy-btn
                :data-copied="copyState === 'copied' ? '' : undefined"
                :data-failed="copyState === 'failed' ? '' : undefined"
                @click="handleCopy"
              >
                <span
                  data-copy-icon="default"
                  class="inline-flex size-4 items-center justify-center"
                  aria-hidden="true"
                >
                  <Icon name="general/copy-01" size="sm" />
                </span>
                <span
                  data-copy-icon="done"
                  class="hidden size-4 items-center justify-center text-success-600"
                  aria-hidden="true"
                >
                  <Icon name="general/check" size="sm" />
                </span>
              </button>
              <span
                role="status"
                data-copy-status
                class="pointer-events-none absolute right-0 top-full z-10 mt-1.5 whitespace-nowrap rounded-md bg-neutral-900 px-2 py-1 text-xs font-medium text-white opacity-0 transition-opacity duration-150"
              >{{ copyMessage }}</span>
            </span>
          </div>

          <pre
            tabindex="0"
            class="overflow-x-auto rounded-md pr-16 font-mono text-base font-normal leading-6 text-slate-700 focus-visible:outline-none focus-visible:focus-ring"
          ><code data-demo-code-body><div
              v-for="(line, lineIdx) in activeSnippet.lines"
              :key="`${activeSnippet.key}-${lineIdx}`"
              class="min-h-6 whitespace-pre"
            ><template v-if="line.length === 0">&nbsp;</template><template v-else v-for="(token, tokenIdx) in line" :key="tokenIdx"><span v-if="TOKEN_CLASSES[token.type]" :class="TOKEN_CLASSES[token.type]">{{ token.text }}</span><template v-else>{{ token.text }}</template></template></div></code></pre>
        </div>
      </div>
    </div>
  </div>
</template>
