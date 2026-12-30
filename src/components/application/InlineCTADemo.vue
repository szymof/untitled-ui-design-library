<script setup lang="ts">
import { computed, nextTick, ref, useId } from "vue";
import Icon from "@/components/foundations/Icon.vue";

type CardKey = "visa" | "mastercard";

interface PaymentCard {
  id: CardKey;
  logo: string;
  alt: string;
  label: string;
  title: string;
  expiry: string;
  email: string;
}

const DEMO_CTA_CARDS: Record<CardKey, PaymentCard> = {
  visa: {
    id: "visa",
    logo: "/assets/misc-icons/payment-method-icons/visa.svg",
    alt: "Visa",
    label: "Visa •••• 1234",
    title: "Visa ending in 1234",
    expiry: "Expiry 06/2028",
    email: "billing@untitledui.com",
  },
  mastercard: {
    id: "mastercard",
    logo: "/assets/misc-icons/payment-method-icons/mastercard.svg",
    alt: "Mastercard",
    label: "Mastercard •••• 5678",
    title: "Mastercard ending in 5678",
    expiry: "Expiry 09/2029",
    email: "finance@untitledui.com",
  },
};

const cardOptions = Object.values(DEMO_CTA_CARDS);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
const changelogId = `${uid}-changelog`;
const emailInputId = `${uid}-email`;
const emailErrorId = `${uid}-email-error`;
const paymentPanelId = `${uid}-payment-panel`;

// 1. Dismissible announcement state
const bannerVisible = ref(true);
const changelogOpen = ref(false);
const restoreBtnEl = ref<HTMLButtonElement | null>(null);
const dismissBtnEl = ref<HTMLButtonElement | null>(null);

// 2. Email subscription state
const email = ref("");
const emailError = ref(false);
const subscribedEmail = ref("");
const emailInputEl = ref<HTMLInputElement | null>(null);

// 3. Payment method state
const selectedCardKey = ref<CardKey>("visa");
const isEditingPayment = ref(false);
const currentCard = computed(() => DEMO_CTA_CARDS[selectedCardKey.value]);

// Shared accessible live announcement
const statusMessage = ref("");

async function dismissBanner() {
  bannerVisible.value = false;
  changelogOpen.value = false;
  statusMessage.value = "Announcement banner dismissed.";
  await nextTick();
  restoreBtnEl.value?.focus();
}

async function restoreBanner() {
  bannerVisible.value = true;
  statusMessage.value = "Announcement banner restored.";
  await nextTick();
  dismissBtnEl.value?.focus();
}

function toggleChangelog() {
  changelogOpen.value = !changelogOpen.value;
  statusMessage.value = changelogOpen.value
    ? "Changelog details expanded."
    : "Changelog details collapsed.";
}

function handleEmailInput() {
  if (emailError.value) {
    emailError.value = false;
  }
}

async function handleSubscribe() {
  const val = email.value.trim();
  if (!EMAIL_REGEX.test(val)) {
    emailError.value = true;
    subscribedEmail.value = "";
    statusMessage.value = "Please enter a valid email address.";
    await nextTick();
    emailInputEl.value?.focus();
    return;
  }
  emailError.value = false;
  subscribedEmail.value = val;
  statusMessage.value = `Subscribed ${val} to product updates.`;
}

async function resetSubscription() {
  email.value = "";
  emailError.value = false;
  subscribedEmail.value = "";
  statusMessage.value = "Subscription form reset.";
  await nextTick();
  emailInputEl.value?.focus();
}

function togglePaymentEdit() {
  isEditingPayment.value = !isEditingPayment.value;
  statusMessage.value = isEditingPayment.value
    ? "Payment method editor opened."
    : `Payment method saved: ${currentCard.value.title}.`;
}

function selectPaymentCard(key: CardKey) {
  selectedCardKey.value = key;
  const card = DEMO_CTA_CARDS[key];
  statusMessage.value = `Selected payment card: ${card.title}, ${card.expiry}.`;
}
</script>

<template>
  <div class="bg-neutral-50 rounded-2xl p-6 border border-neutral-200 flex flex-col gap-6 min-w-0">
    <p role="status" aria-live="polite" class="sr-only">{{ statusMessage }}</p>

    <!-- 1. Interactive Update Banner -->
    <div class="flex flex-col gap-3 min-w-0">
      <div class="flex items-center justify-between gap-3">
        <span class="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          Dismissible announcement
        </span>
        <button
          v-show="!bannerVisible"
          ref="restoreBtnEl"
          type="button"
          class="btn btn-link-sm btn-link-color"
          @click="restoreBanner"
        >
          Restore banner
        </button>
      </div>

      <article
        v-show="bannerVisible"
        class="w-full max-w-[768px] bg-white rounded-xl border border-neutral-200 shadow-xs flex flex-col sm:flex-row overflow-hidden"
      >
        <img
          src="/assets/avatars-users/Image-1.jpg"
          alt="Team member smiling in office"
          class="w-full h-48 sm:w-60 sm:h-auto sm:self-stretch object-cover shrink-0 border-b sm:border-b-0 sm:border-r border-neutral-200 bg-neutral-100"
        />
        <div class="flex-1 min-w-0 p-6 flex flex-col gap-4">
          <div class="flex flex-col gap-0.5">
            <h3 class="text-base font-semibold text-neutral-900 leading-6">
              We’ve just released a new update!
            </h3>
            <p class="text-sm text-neutral-600 leading-5">
              Check out the all new dashboard view. Pages and now load faster.
            </p>
          </div>
          <div
            v-show="changelogOpen"
            :id="changelogId"
            class="rounded-lg bg-neutral-50 border border-neutral-200 px-3.5 py-2.5 text-xs text-neutral-700 leading-5"
          >
            <strong class="font-semibold text-neutral-900">v4.2 Changelog:</strong>
            42% faster dashboard hydration, keyboard shortcuts in tables, and dark-mode token
            refinements.
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <button
              ref="dismissBtnEl"
              type="button"
              class="btn btn-sm btn-secondary"
              @click="dismissBanner"
            >
              Dismiss
            </button>
            <button
              type="button"
              class="btn btn-sm btn-primary"
              :aria-expanded="changelogOpen ? 'true' : 'false'"
              :aria-controls="changelogId"
              @click="toggleChangelog"
            >
              Changelog
            </button>
          </div>
        </div>
      </article>
    </div>

    <!-- 2. Interactive Email Subscribe -->
    <div class="flex flex-col gap-3 border-t border-neutral-200 pt-6 min-w-0">
      <span class="text-xs font-semibold uppercase tracking-wider text-neutral-400">
        Email subscription with validation
      </span>

      <article
        class="w-full max-w-[768px] p-6 bg-white rounded-xl border border-neutral-200 shadow-xs flex flex-col gap-5"
      >
        <div class="flex flex-col gap-0.5">
          <h3 class="text-base font-semibold text-neutral-900 leading-6">
            We’ve just released a new update!
          </h3>
          <p class="text-sm text-neutral-600 leading-5">
            Check out the all new dashboard view. Pages and now load faster.
          </p>
        </div>

        <form class="w-full max-w-96 flex flex-col gap-3" novalidate @submit.prevent="handleSubscribe">
          <div class="flex flex-col sm:flex-row sm:items-end gap-3">
            <div class="input-field flex-1 min-w-0 w-auto">
              <label :for="emailInputId" class="input-label">Subscribe to updates</label>
              <div :class="['input-control input-md px-3 gap-2', { 'is-error': emailError }]">
                <Icon
                  name="communication/communication-12"
                  size="md"
                  class="text-neutral-400 shrink-0"
                />
                <input
                  :id="emailInputId"
                  ref="emailInputEl"
                  v-model="email"
                  type="email"
                  placeholder="you@untitledui.com"
                  :aria-invalid="emailError ? 'true' : undefined"
                  :aria-describedby="emailError ? emailErrorId : undefined"
                  class="input-native min-w-0 flex-1"
                  @input="handleEmailInput"
                />
              </div>
            </div>
            <button type="submit" class="btn btn-md btn-primary shrink-0">Subscribe</button>
          </div>

          <p v-if="emailError" :id="emailErrorId" role="alert" class="input-hint-error">
            Please enter a valid email address.
          </p>

          <div
            v-if="subscribedEmail"
            class="flex items-center justify-between gap-3 rounded-lg bg-success-50 border border-success-200 px-3.5 py-2.5 text-sm text-success-700"
          >
            <div class="flex items-center gap-2 min-w-0">
              <Icon name="general/check-circle" size="sm" class="text-success-600 shrink-0" />
              <span class="truncate">
                Subscribed <strong class="font-semibold">{{ subscribedEmail }}</strong> to product
                updates.
              </span>
            </div>
            <button
              type="button"
              class="btn btn-link-sm btn-link-gray shrink-0"
              @click="resetSubscription"
            >
              Reset
            </button>
          </div>
        </form>
      </article>
    </div>

    <!-- 3. Interactive Payment Method -->
    <div class="flex flex-col gap-3 border-t border-neutral-200 pt-6 min-w-0">
      <span class="text-xs font-semibold uppercase tracking-wider text-neutral-400">
        Editable payment method
      </span>

      <article
        class="w-full max-w-[768px] p-6 bg-white rounded-xl border border-neutral-200 shadow-xs flex flex-col gap-5"
      >
        <div class="flex flex-col gap-0.5">
          <h3 class="text-base font-semibold text-neutral-900 leading-6">Payment method</h3>
          <p class="text-sm text-neutral-600 leading-5">Change how you pay for your plan.</p>
        </div>

        <div class="p-4 bg-white rounded-lg border border-neutral-200 flex flex-col gap-4">
          <div class="flex items-start gap-3">
            <img
              :src="currentCard.logo"
              :alt="currentCard.alt"
              class="w-11 h-8 shrink-0 object-contain"
            />
            <div class="flex-1 flex flex-col gap-2 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <div class="flex flex-col min-w-0">
                  <span class="text-sm font-medium text-neutral-700 leading-5">
                    {{ currentCard.title }}
                  </span>
                  <span class="text-sm text-neutral-600 leading-5">{{ currentCard.expiry }}</span>
                </div>
                <button
                  type="button"
                  class="btn btn-sm btn-secondary shrink-0"
                  :aria-expanded="isEditingPayment ? 'true' : 'false'"
                  :aria-controls="paymentPanelId"
                  @click="togglePaymentEdit"
                >
                  Edit
                </button>
              </div>
              <div class="flex items-center gap-1.5 text-sm text-neutral-600 leading-5 min-w-0">
                <Icon
                  name="communication/communication-12"
                  size="sm"
                  class="text-neutral-400 shrink-0"
                />
                <span class="truncate">{{ currentCard.email }}</span>
              </div>
            </div>
          </div>

          <div
            v-show="isEditingPayment"
            :id="paymentPanelId"
            class="border-t border-neutral-200 pt-4"
          >
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="btn-group btn-group-sm" role="group" aria-label="Select payment card">
                <button
                  v-for="card in cardOptions"
                  :key="card.id"
                  type="button"
                  :class="['btn-group-item', { 'is-active': selectedCardKey === card.id }]"
                  :aria-pressed="selectedCardKey === card.id ? 'true' : 'false'"
                  @click="selectPaymentCard(card.id)"
                >
                  {{ card.label }}
                </button>
              </div>
              <button type="button" class="btn btn-sm btn-primary" @click="togglePaymentEdit">
                Done
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>
