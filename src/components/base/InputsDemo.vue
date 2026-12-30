<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId } from "vue";
import Icon from "@/components/foundations/Icon.vue";

export interface Props {
  section: "standard" | "composite" | "textarea";
}

defineProps<Props>();

const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

/* ============================================================================
 * Standard section: Email, Phone (country dropdown), Sale amount (currency), Website
 * ========================================================================== */
const emailValue = ref("");

interface CountryOption {
  code: "US" | "UK" | "PL" | "DE";
  label: string;
  dial: string;
  placeholder: string;
}

const countries: CountryOption[] = [
  { code: "US", label: "United States", dial: "+1", placeholder: "+1 (555) 000-0000" },
  { code: "UK", label: "United Kingdom", dial: "+44", placeholder: "+44 20 7946 0958" },
  { code: "PL", label: "Poland", dial: "+48", placeholder: "+48 500 000 000" },
  { code: "DE", label: "Germany", dial: "+49", placeholder: "+49 30 901820" },
];

const selectedCountryCode = ref<CountryOption["code"]>("US");
const activeCountry = computed(
  () => countries.find((c) => c.code === selectedCountryCode.value) ?? countries[0]
);
const phoneValue = ref(countries[0].placeholder);
const countryMenuOpen = ref(false);
const countryDropdownRef = ref<HTMLElement | null>(null);
const countryTriggerRef = ref<HTMLButtonElement | null>(null);
const countryItemRefs = ref<(HTMLButtonElement | null)[]>([]);

function setCountryItemRef(el: unknown, idx: number) {
  countryItemRefs.value[idx] = el as HTMLButtonElement | null;
}

function toggleCountryMenu() {
  const next = !countryMenuOpen.value;
  currencyMenuOpen.value = false;
  countryMenuOpen.value = next;
  if (next) {
    nextTick(() => {
      const idx = countries.findIndex((c) => c.code === selectedCountryCode.value);
      countryItemRefs.value[idx >= 0 ? idx : 0]?.focus();
    });
  }
}

function selectCountry(option: CountryOption) {
  const prevCountry = activeCountry.value;
  const trimmed = phoneValue.value.trim();
  const isDefaultSample = !trimmed || countries.some((c) => c.placeholder === trimmed);

  selectedCountryCode.value = option.code;

  if (isDefaultSample) {
    phoneValue.value = option.placeholder;
  } else if (trimmed.startsWith(prevCountry.dial)) {
    phoneValue.value = `${option.dial}${trimmed.slice(prevCountry.dial.length)}`;
  }

  countryMenuOpen.value = false;
  nextTick(() => countryTriggerRef.value?.focus());
}

function onCountryMenuKeydown(e: KeyboardEvent, idx: number) {
  if (e.key === "Escape") {
    e.preventDefault();
    countryMenuOpen.value = false;
    countryTriggerRef.value?.focus();
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    countryItemRefs.value[(idx + 1) % countries.length]?.focus();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    countryItemRefs.value[(idx - 1 + countries.length) % countries.length]?.focus();
  } else if (e.key === "Home") {
    e.preventDefault();
    countryItemRefs.value[0]?.focus();
  } else if (e.key === "End") {
    e.preventDefault();
    countryItemRefs.value[countries.length - 1]?.focus();
  }
}

interface CurrencyOption {
  code: "USD" | "EUR" | "GBP" | "PLN";
  symbol: string;
}

const currencies: CurrencyOption[] = [
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" },
  { code: "PLN", symbol: "zł" },
];

const selectedCurrencyCode = ref<CurrencyOption["code"]>("USD");
const activeCurrency = computed(
  () => currencies.find((c) => c.code === selectedCurrencyCode.value) ?? currencies[0]
);
const saleAmount = ref("1,000.00");
const currencyMenuOpen = ref(false);
const currencyDropdownRef = ref<HTMLElement | null>(null);
const currencyTriggerRef = ref<HTMLButtonElement | null>(null);
const currencyItemRefs = ref<(HTMLButtonElement | null)[]>([]);

function setCurrencyItemRef(el: unknown, idx: number) {
  currencyItemRefs.value[idx] = el as HTMLButtonElement | null;
}

function toggleCurrencyMenu() {
  const next = !currencyMenuOpen.value;
  countryMenuOpen.value = false;
  currencyMenuOpen.value = next;
  if (next) {
    nextTick(() => {
      const idx = currencies.findIndex((c) => c.code === selectedCurrencyCode.value);
      currencyItemRefs.value[idx >= 0 ? idx : 0]?.focus();
    });
  }
}

function selectCurrency(option: CurrencyOption) {
  selectedCurrencyCode.value = option.code;
  currencyMenuOpen.value = false;
  nextTick(() => currencyTriggerRef.value?.focus());
}

function onCurrencyMenuKeydown(e: KeyboardEvent, idx: number) {
  if (e.key === "Escape") {
    e.preventDefault();
    currencyMenuOpen.value = false;
    currencyTriggerRef.value?.focus();
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    currencyItemRefs.value[(idx + 1) % currencies.length]?.focus();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    currencyItemRefs.value[(idx - 1 + currencies.length) % currencies.length]?.focus();
  } else if (e.key === "Home") {
    e.preventDefault();
    currencyItemRefs.value[0]?.focus();
  } else if (e.key === "End") {
    e.preventDefault();
    currencyItemRefs.value[currencies.length - 1]?.focus();
  }
}

const websiteValue = ref("www.untitledui.com");

function handleDocumentClick(e: MouseEvent) {
  const target = e.target as Node | null;
  if (countryMenuOpen.value && countryDropdownRef.value && target && !countryDropdownRef.value.contains(target)) {
    countryMenuOpen.value = false;
  }
  if (currencyMenuOpen.value && currencyDropdownRef.value && target && !currencyDropdownRef.value.contains(target)) {
    currencyMenuOpen.value = false;
  }
}

/* ============================================================================
 * Composite section: Card number, Website + Copy, Tags input
 * ========================================================================== */
const DEFAULT_TAGS = ["Design", "Marketing"];

const cardNumber = ref("1234 1234 1234 1234");
const copyUrl = ref("www.untitledui.com");
const copied = ref(false);
let copyTimer: ReturnType<typeof setTimeout> | null = null;

async function handleCopy() {
  const textToCopy = copyUrl.value.trim() || "www.untitledui.com";
  let succeeded = false;

  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(textToCopy);
      succeeded = true;
    } catch {
      succeeded = false;
    }
  }

  if (!succeeded && typeof document !== "undefined") {
    try {
      const ta = document.createElement("textarea");
      ta.value = textToCopy;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch {
      // Clipboard blocked in restricted context; still provide UI feedback
    }
  }

  copied.value = true;
  if (copyTimer) clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copied.value = false;
    copyTimer = null;
  }, 1500);
}

const inputTags = ref<string[]>([...DEFAULT_TAGS]);
const newInputTag = ref("");
const inputTagsChanged = computed(
  () =>
    inputTags.value.length !== DEFAULT_TAGS.length ||
    inputTags.value.some((t, i) => t !== DEFAULT_TAGS[i])
);

function addInputTag() {
  const clean = newInputTag.value.trim();
  if (!clean) return;
  if (!inputTags.value.some((t) => t.toLowerCase() === clean.toLowerCase())) {
    inputTags.value.push(clean);
  }
  newInputTag.value = "";
}

function removeInputTag(tag: string) {
  inputTags.value = inputTags.value.filter((t) => t !== tag);
}

function onInputTagBackspace() {
  if (!newInputTag.value && inputTags.value.length > 0) {
    inputTags.value.pop();
  }
}

function restoreInputTags() {
  inputTags.value = [...DEFAULT_TAGS];
  newInputTag.value = "";
}

/* ============================================================================
 * Textarea section: Description & Description (tags)
 * ========================================================================== */
const descriptionText = ref(
  "A little about the company and the team that you’ll be working with."
);
const textareaTags = ref<string[]>([...DEFAULT_TAGS]);
const newTextareaTag = ref("");
const textareaTagsChanged = computed(
  () =>
    textareaTags.value.length !== DEFAULT_TAGS.length ||
    textareaTags.value.some((t, i) => t !== DEFAULT_TAGS[i])
);

function addTextareaTag() {
  const clean = newTextareaTag.value.trim();
  if (!clean) return;
  if (!textareaTags.value.some((t) => t.toLowerCase() === clean.toLowerCase())) {
    textareaTags.value.push(clean);
  }
  newTextareaTag.value = "";
}

function removeTextareaTag(tag: string) {
  textareaTags.value = textareaTags.value.filter((t) => t !== tag);
}

function restoreTextareaTags() {
  textareaTags.value = [...DEFAULT_TAGS];
  newTextareaTag.value = "";
}

onMounted(() => {
  document.addEventListener("click", handleDocumentClick);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleDocumentClick);
  if (copyTimer) clearTimeout(copyTimer);
});
</script>

<template>
  <!-- Section 1: Text, Phone, Amount & Website inputs -->
  <div v-if="section === 'standard'" class="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
    <!-- Email -->
    <div class="input-field min-w-0">
      <label :for="`${uid}-email`" class="input-label">
        Email <span class="text-brand-600" aria-hidden="true">*</span>
      </label>
      <div class="input-control input-md has-dropdown px-3.5 gap-2">
        <Icon name="communication/communication-12" size="md" class="text-neutral-500" />
        <input
          :id="`${uid}-email`"
          v-model="emailValue"
          type="email"
          placeholder="olivia@untitledui.com"
          :aria-describedby="`${uid}-email-hint`"
          class="input-native min-w-0 flex-1"
        />
        <span class="tooltip-wrap shrink-0">
          <button
            type="button"
            class="tooltip-trigger-btn"
            aria-label="More information about Email"
            :aria-describedby="`${uid}-email-tip`"
          >
            <Icon name="general/help-circle" size="sm" />
          </button>
          <span
            :id="`${uid}-email-tip`"
            role="tooltip"
            class="tooltip-box tooltip-popup bottom-full mb-2 right-0"
          >
            <span>This field is required.</span>
            <span class="tooltip-arrow tooltip-arrow-bottom-right" aria-hidden="true" />
          </span>
        </span>
      </div>
      <p :id="`${uid}-email-hint`" class="input-hint">This is a hint text to help user.</p>
    </div>

    <!-- Phone number with country dropdown -->
    <div class="input-field min-w-0">
      <label :for="`${uid}-phone`" class="input-label">
        Phone number <span class="text-brand-600" aria-hidden="true">*</span>
      </label>
      <div class="input-control input-md has-dropdown pr-3.5 gap-2">
        <div ref="countryDropdownRef" class="relative self-stretch flex" data-demo-dropdown>
          <button
            ref="countryTriggerRef"
            type="button"
            :aria-expanded="countryMenuOpen ? 'true' : 'false'"
            aria-haspopup="menu"
            :aria-controls="`${uid}-country-menu`"
            :aria-label="`Country code: ${activeCountry.label} (${activeCountry.dial})`"
            class="input-addon gap-1.5 text-neutral-700 font-medium hover:bg-neutral-50 focus-visible:outline-none focus-visible:focus-ring cursor-pointer"
            @click="toggleCountryMenu"
          >
            <span>{{ activeCountry.code }}</span>
            <Icon name="arrows/arrows-50" size="sm" class="text-neutral-500" />
          </button>
          <div
            v-show="countryMenuOpen"
            :id="`${uid}-country-menu`"
            role="menu"
            aria-label="Select country code"
            class="dropdown-menu absolute left-0 top-full mt-1.5 z-30 w-44"
          >
            <div class="dropdown-section">
              <button
                v-for="(country, idx) in countries"
                :key="country.code"
                :ref="(el) => setCountryItemRef(el, idx)"
                type="button"
                role="menuitem"
                :class="[
                  'dropdown-item',
                  country.code === selectedCountryCode && 'bg-neutral-50 text-neutral-900',
                ]"
                @click="selectCountry(country)"
                @keydown="onCountryMenuKeydown($event, idx)"
              >
                <span>{{ country.label }}</span>
                <span class="dropdown-shortcut">{{ country.dial }}</span>
              </button>
            </div>
          </div>
        </div>
        <input
          :id="`${uid}-phone`"
          v-model="phoneValue"
          type="tel"
          :placeholder="activeCountry.placeholder"
          :aria-describedby="`${uid}-phone-hint`"
          class="input-native min-w-0 flex-1"
        />
        <span class="tooltip-wrap shrink-0">
          <button
            type="button"
            class="tooltip-trigger-btn"
            aria-label="More information about Phone number"
            :aria-describedby="`${uid}-phone-tip`"
          >
            <Icon name="general/help-circle" size="sm" />
          </button>
          <span
            :id="`${uid}-phone-tip`"
            role="tooltip"
            class="tooltip-box tooltip-popup bottom-full mb-2 right-0"
          >
            <span>This field is required.</span>
            <span class="tooltip-arrow tooltip-arrow-bottom-right" aria-hidden="true" />
          </span>
        </span>
      </div>
      <p :id="`${uid}-phone-hint`" class="input-hint">This is a hint text to help user.</p>
    </div>

    <!-- Sale amount with inline symbol + currency dropdown -->
    <div class="input-field min-w-0">
      <label :for="`${uid}-amount`" class="input-label">
        Sale amount <span class="text-brand-600" aria-hidden="true">*</span>
      </label>
      <div class="input-control input-md has-dropdown pl-3.5 gap-2">
        <span class="shrink-0 font-medium text-neutral-500" aria-hidden="true">{{ activeCurrency.symbol }}</span>
        <input
          :id="`${uid}-amount`"
          v-model="saleAmount"
          type="text"
          placeholder="1,000.00"
          :aria-describedby="`${uid}-amount-hint`"
          class="input-native min-w-0 flex-1"
        />
        <span class="tooltip-wrap shrink-0">
          <button
            type="button"
            class="tooltip-trigger-btn"
            aria-label="More information about Sale amount"
            :aria-describedby="`${uid}-amount-tip`"
          >
            <Icon name="general/help-circle" size="sm" />
          </button>
          <span
            :id="`${uid}-amount-tip`"
            role="tooltip"
            class="tooltip-box tooltip-popup bottom-full mb-2 right-0"
          >
            <span>This field is required.</span>
            <span class="tooltip-arrow tooltip-arrow-bottom-right" aria-hidden="true" />
          </span>
        </span>
        <div ref="currencyDropdownRef" class="relative self-stretch flex" data-demo-dropdown>
          <button
            ref="currencyTriggerRef"
            type="button"
            :aria-expanded="currencyMenuOpen ? 'true' : 'false'"
            aria-haspopup="menu"
            :aria-controls="`${uid}-currency-menu`"
            :aria-label="`Currency: ${activeCurrency.code} (${activeCurrency.symbol})`"
            class="input-addon input-addon-trailing gap-1 text-neutral-700 font-medium hover:bg-neutral-50 focus-visible:outline-none focus-visible:focus-ring cursor-pointer"
            @click="toggleCurrencyMenu"
          >
            <span>{{ activeCurrency.code }}</span>
            <Icon name="arrows/arrows-50" size="sm" class="text-neutral-500" />
          </button>
          <div
            v-show="currencyMenuOpen"
            :id="`${uid}-currency-menu`"
            role="menu"
            aria-label="Select currency"
            class="dropdown-menu absolute right-0 top-full mt-1.5 z-30 w-40"
          >
            <div class="dropdown-section">
              <button
                v-for="(currency, idx) in currencies"
                :key="currency.code"
                :ref="(el) => setCurrencyItemRef(el, idx)"
                type="button"
                role="menuitem"
                :class="[
                  'dropdown-item',
                  currency.code === selectedCurrencyCode && 'bg-neutral-50 text-neutral-900',
                ]"
                @click="selectCurrency(currency)"
                @keydown="onCurrencyMenuKeydown($event, idx)"
              >
                <span>{{ currency.code }}</span>
                <span class="dropdown-shortcut">{{ currency.symbol }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <p :id="`${uid}-amount-hint`" class="input-hint">This is a hint text to help user.</p>
    </div>

    <!-- Website -->
    <div class="input-field min-w-0">
      <label :for="`${uid}-website`" class="input-label">
        Website <span class="text-brand-600" aria-hidden="true">*</span>
      </label>
      <div class="input-control input-md has-dropdown pr-3.5 gap-2">
        <span class="input-addon shrink-0">https://</span>
        <input
          :id="`${uid}-website`"
          v-model="websiteValue"
          type="text"
          placeholder="www.untitledui.com"
          :aria-describedby="`${uid}-website-hint`"
          class="input-native min-w-0 flex-1"
        />
        <span class="tooltip-wrap shrink-0">
          <button
            type="button"
            class="tooltip-trigger-btn"
            aria-label="More information about Website"
            :aria-describedby="`${uid}-website-tip`"
          >
            <Icon name="general/help-circle" size="sm" />
          </button>
          <span
            :id="`${uid}-website-tip`"
            role="tooltip"
            class="tooltip-box tooltip-popup bottom-full mb-2 right-0"
          >
            <span>This field is required.</span>
            <span class="tooltip-arrow tooltip-arrow-bottom-right" aria-hidden="true" />
          </span>
        </span>
      </div>
      <p :id="`${uid}-website-hint`" class="input-hint">This is a hint text to help user.</p>
    </div>
  </div>

  <!-- Section 2: Card, Tags & Copy inputs -->
  <div v-else-if="section === 'composite'" class="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
    <!-- Card number -->
    <div class="input-field min-w-0">
      <label :for="`${uid}-card`" class="input-label">
        Card number <span class="text-brand-600" aria-hidden="true">*</span>
      </label>
      <div class="input-control input-md has-dropdown px-3.5 gap-2.5">
        <img
          src="/assets/misc-icons/payment-method-icons/mastercard.svg"
          alt="Mastercard"
          class="w-8 h-5 shrink-0 object-contain"
        />
        <input
          :id="`${uid}-card`"
          v-model="cardNumber"
          type="text"
          placeholder="0000 0000 0000 0000"
          :aria-describedby="`${uid}-card-hint`"
          class="input-native min-w-0 flex-1"
        />
        <span class="tooltip-wrap shrink-0">
          <button
            type="button"
            class="tooltip-trigger-btn"
            aria-label="More information about Card number"
            :aria-describedby="`${uid}-card-tip`"
          >
            <Icon name="general/help-circle" size="sm" />
          </button>
          <span
            :id="`${uid}-card-tip`"
            role="tooltip"
            class="tooltip-box tooltip-popup bottom-full mb-2 right-0"
          >
            <span>This field is required.</span>
            <span class="tooltip-arrow tooltip-arrow-bottom-right" aria-hidden="true" />
          </span>
        </span>
      </div>
      <p :id="`${uid}-card-hint`" class="input-hint">This is a hint text to help user.</p>
    </div>

    <!-- Website + Copy -->
    <div class="input-field min-w-0">
      <label :for="`${uid}-copy`" class="input-label">
        Website <span class="text-brand-600" aria-hidden="true">*</span>
      </label>
      <div class="input-control input-md has-dropdown pl-3.5 gap-2">
        <input
          :id="`${uid}-copy`"
          v-model="copyUrl"
          type="text"
          placeholder="www.untitledui.com"
          :aria-describedby="`${uid}-copy-hint`"
          class="input-native min-w-0 flex-1"
        />
        <span class="tooltip-wrap shrink-0">
          <button
            type="button"
            class="tooltip-trigger-btn"
            aria-label="More information about Website"
            :aria-describedby="`${uid}-copy-tip`"
          >
            <Icon name="general/help-circle" size="sm" />
          </button>
          <span
            :id="`${uid}-copy-tip`"
            role="tooltip"
            class="tooltip-box tooltip-popup bottom-full mb-2 right-0"
          >
            <span>This field is required.</span>
            <span class="tooltip-arrow tooltip-arrow-bottom-right" aria-hidden="true" />
          </span>
        </span>
        <button
          type="button"
          class="input-addon input-addon-trailing gap-1.5 font-semibold text-neutral-700 hover:bg-neutral-50 focus-visible:outline-none focus-visible:focus-ring cursor-pointer shrink-0"
          @click="handleCopy"
        >
          <Icon
            :name="copied ? 'general/check' : 'general/copy-01'"
            size="sm"
            :class="copied ? 'text-success-600' : 'text-neutral-500'"
          />
          <span>{{ copied ? "Copied!" : "Copy" }}</span>
        </button>
      </div>
      <p :id="`${uid}-copy-hint`" class="input-hint">Click Copy to copy the website URL.</p>
      <span class="sr-only" role="status" aria-live="polite">
        {{ copied ? `Copied ${copyUrl || "www.untitledui.com"} to clipboard.` : "" }}
      </span>
    </div>

    <!-- Tags input -->
    <div class="input-field min-w-0 md:col-span-2">
      <label :for="`${uid}-tags`" class="input-label">
        Tags <span class="text-brand-600" aria-hidden="true">*</span>
      </label>
      <div class="input-control input-md has-dropdown flex-wrap px-3 py-1.5 gap-1.5">
        <span
          v-for="tag in inputTags"
          :key="tag"
          class="tag-chip tag-sm shrink-0"
        >
          <span>{{ tag }}</span>
          <button
            type="button"
            class="tag-close"
            :aria-label="`Remove ${tag} tag`"
            @click="removeInputTag(tag)"
          >
            <Icon name="general/x-close" :size="12" class="size-3" />
          </button>
        </span>
        <input
          :id="`${uid}-tags`"
          v-model="newInputTag"
          type="text"
          placeholder="Add tag"
          :aria-describedby="`${uid}-tags-hint`"
          class="input-native min-w-[6rem] flex-1 text-sm"
          @keydown.enter.prevent="addInputTag"
          @keydown.backspace="onInputTagBackspace"
        />
        <span class="tooltip-wrap shrink-0">
          <button
            type="button"
            class="tooltip-trigger-btn"
            aria-label="More information about Tags"
            :aria-describedby="`${uid}-tags-tip`"
          >
            <Icon name="general/help-circle" size="sm" />
          </button>
          <span
            :id="`${uid}-tags-tip`"
            role="tooltip"
            class="tooltip-box tooltip-popup bottom-full mb-2 right-0"
          >
            <span>Press Enter to add a new tag.</span>
            <span class="tooltip-arrow tooltip-arrow-bottom-right" aria-hidden="true" />
          </span>
        </span>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p :id="`${uid}-tags-hint`" class="input-hint">
          Type a tag name and press Enter to add, or click × to remove.
        </p>
        <button
          v-if="inputTagsChanged"
          type="button"
          class="text-xs font-medium text-brand-700 underline hover:text-brand-800 focus-visible:outline-none focus-visible:focus-ring rounded cursor-pointer"
          @click="restoreInputTags"
        >
          Restore tags
        </button>
      </div>
    </div>
  </div>

  <!-- Section 3: Textareas -->
  <div v-else class="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
    <!-- Description -->
    <div class="input-field min-w-0">
      <label :for="`${uid}-desc`" class="input-label">
        Description <span class="text-brand-600" aria-hidden="true">*</span>
      </label>
      <div class="textarea-control">
        <textarea
          :id="`${uid}-desc`"
          v-model="descriptionText"
          rows="4"
          placeholder="Enter a description..."
          :aria-describedby="`${uid}-desc-hint`"
          class="input-native resize-none flex-1 w-full"
        />
      </div>
      <p :id="`${uid}-desc-hint`" class="input-hint">This is a hint text to help user.</p>
    </div>

    <!-- Description with tags -->
    <div class="input-field min-w-0">
      <label :for="`${uid}-desc-tags`" class="input-label">
        Description (tags) <span class="text-brand-600" aria-hidden="true">*</span>
      </label>
      <div class="textarea-control">
        <div v-if="textareaTags.length > 0" class="flex flex-wrap items-center gap-1.5 mb-2">
          <span
            v-for="tag in textareaTags"
            :key="tag"
            class="tag-chip tag-sm"
          >
            <span>{{ tag }}</span>
            <button
              type="button"
              class="tag-close"
              :aria-label="`Remove ${tag} tag`"
              @click="removeTextareaTag(tag)"
            >
              <Icon name="general/x-close" :size="12" class="size-3" />
            </button>
          </span>
        </div>
        <textarea
          :id="`${uid}-desc-tags`"
          v-model="newTextareaTag"
          rows="3"
          placeholder="Add tag and press Enter..."
          :aria-describedby="`${uid}-desc-tags-hint`"
          class="input-native resize-none flex-1 w-full"
          @keydown.enter.prevent="addTextareaTag"
        />
      </div>
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p :id="`${uid}-desc-tags-hint`" class="input-hint">
          Type a tag and press Enter to add, or click × to remove.
        </p>
        <button
          v-if="textareaTagsChanged"
          type="button"
          class="text-xs font-medium text-brand-700 underline hover:text-brand-800 focus-visible:outline-none focus-visible:focus-ring rounded cursor-pointer"
          @click="restoreTextareaTags"
        >
          Restore tags
        </button>
      </div>
    </div>
  </div>
</template>
