<script setup lang="ts">
import { computed, ref, useId } from "vue";
import SlideoutMenu, { type SlideoutClosePayload } from "@/components/application/SlideoutMenu.vue";
import Icon from "@/components/foundations/Icon.vue";

const uid = useId();
const teamSearchId = `demo-sld-team-search-${uid}`;
const shippingId = `demo-sld-shipping-${uid}`;
const promoInputId = `demo-sld-promo-input-${uid}`;
const promoFeedbackId = `demo-sld-promo-feedback-${uid}`;

const status = ref("Ready — click any button to open a live slideout drawer.");

/* --- 1. Filters Drawer State --- */
const teamOptions = [
  { value: "Design", badgeClass: "badge-brand" },
  { value: "Product", badgeClass: "badge-blue" },
  { value: "Marketing", badgeClass: "badge-indigo" },
  { value: "Sales", badgeClass: "badge-success" },
] as const;

const roleOptions = [
  "Backend Developer",
  "Frontend Developer",
  "Product Designer",
] as const;

const selectedTeams = ref<string[]>(["Design", "Product"]);
const selectedRoles = ref<string[]>(["Frontend Developer"]);

function handleFiltersConfirm() {
  const teamsText = selectedTeams.value.join(", ") || "none";
  status.value = `Applied filters: ${selectedTeams.value.length} team(s) (${teamsText}), ${selectedRoles.value.length} role(s).`;
}

function handleFiltersCancel() {
  status.value = "Filters cancelled";
}

function handleFiltersClose(payload: SlideoutClosePayload) {
  if (payload.reason === "dismiss") {
    status.value = "Filters drawer dismissed";
  }
}

/* --- 2. Team Members Drawer State --- */
const teamMembers = [
  { name: "Olivia Rhye", role: "Product Designer", avatar: "/assets/avatars-users/Image.jpg" },
  { name: "Phoenix Baker", role: "Product Manager", avatar: "/assets/avatars-users/Image-3.jpg" },
  { name: "Lana Steiner", role: "Frontend Developer", avatar: "/assets/avatars-users/Image-4.jpg" },
  { name: "Demi Wilkinson", role: "Backend Developer", avatar: "/assets/avatars-users/Image-5.jpg" },
];

const teamQuery = ref("");
const filteredMembers = computed(() => {
  const q = teamQuery.value.trim().toLowerCase();
  if (!q) return teamMembers;
  return teamMembers.filter(
    (m) => m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q)
  );
});

function handleTeamClose() {
  status.value = "Team drawer closed";
}

/* --- 3. Notifications Drawer State --- */
type NotifChannel = "None" | "In-app" | "Email";
const notifOptions: NotifChannel[] = ["None", "In-app", "Email"];
const mentionsPref = ref<NotifChannel>("In-app");
const newProjectsPref = ref<NotifChannel>("Email");

function handleNotificationsConfirm() {
  status.value = `Saved preferences (Message mentions: ${mentionsPref.value} · New projects: ${newProjectsPref.value})`;
}

function handleNotificationsCancel() {
  status.value = "Notification changes cancelled";
}

function handleNotificationsClose(payload: SlideoutClosePayload) {
  if (payload.reason === "dismiss") {
    status.value = "Notifications unchanged";
  }
}

/* --- 4. Order Summary Drawer State --- */
const ORDER_BASE = 49.0;
const shippingCost = ref("3.99");
const promoInput = ref("FRIENDS");
const appliedPromoCode = ref("FRIENDS");
const promoError = ref("");
const promoSuccess = ref('Code "FRIENDS" applied (10% off).');
const orderDrawerRef = ref<InstanceType<typeof SlideoutMenu> | null>(null);

const discountRate = computed(() => {
  if (appliedPromoCode.value === "FRIENDS") return 0.1;
  if (appliedPromoCode.value === "WELCOME20") return 0.2;
  return 0;
});

const discountAmount = computed(() => ORDER_BASE * discountRate.value);
const numericShipping = computed(() => Number.parseFloat(shippingCost.value) || 0);
const subtotal = computed(() => ORDER_BASE - discountAmount.value + numericShipping.value);

const discountLabel = computed(() =>
  discountRate.value > 0
    ? `${Math.round(discountRate.value * 100)}% (-$${discountAmount.value.toFixed(2)})`
    : "$0.00"
);

const shippingLabel = computed(() =>
  numericShipping.value === 0 ? "Free" : `$${numericShipping.value.toFixed(2)}`
);

function applyPromoCode() {
  const code = promoInput.value.trim().toUpperCase();
  promoInput.value = code;
  if (!code) {
    appliedPromoCode.value = "";
    promoError.value = "";
    promoSuccess.value = "";
    return;
  }
  if (code === "FRIENDS") {
    appliedPromoCode.value = "FRIENDS";
    promoError.value = "";
    promoSuccess.value = 'Code "FRIENDS" applied (10% off).';
  } else if (code === "WELCOME20") {
    appliedPromoCode.value = "WELCOME20";
    promoError.value = "";
    promoSuccess.value = 'Code "WELCOME20" applied (20% off).';
  } else {
    appliedPromoCode.value = "";
    promoSuccess.value = "";
    promoError.value = `Invalid discount code "${code}". Try FRIENDS or WELCOME20.`;
  }
}

function handleCheckout() {
  status.value = `Proceeding to checkout ($${subtotal.value.toFixed(2)})`;
  orderDrawerRef.value?.closeDrawer("confirm");
}

function handleOrderClose(payload: SlideoutClosePayload) {
  if (payload.reason === "dismiss") {
    status.value = "Order summary closed";
  }
}
</script>

<template>
  <div class="bg-neutral-50 rounded-xl p-5 sm:p-6 border border-neutral-200/80 flex flex-wrap items-center justify-between gap-4 min-w-0">
    <div class="flex flex-wrap items-center gap-3">
      <!-- 1. Filters drawer -->
      <SlideoutMenu
        trigger-label="Open Filters drawer"
        trigger-variant="primary"
        title="Filters"
        subtitle="Apply filters to table data."
        confirm-label="Apply"
        cancel-label="Cancel"
        close-label="Close filters drawer"
        @confirm="handleFiltersConfirm"
        @cancel="handleFiltersCancel"
        @close="handleFiltersClose"
      >
        <div class="flex flex-col gap-5">
          <fieldset class="flex flex-col gap-3">
            <legend class="text-sm font-semibold text-neutral-900">Teams</legend>
            <div class="flex flex-col gap-2.5 pl-1 pt-1">
              <label
                v-for="team in teamOptions"
                :key="team.value"
                :for="`demo-sld-team-${team.value.toLowerCase()}-${uid}`"
                class="inline-flex items-center gap-2.5 cursor-pointer select-none"
              >
                <input
                  :id="`demo-sld-team-${team.value.toLowerCase()}-${uid}`"
                  v-model="selectedTeams"
                  type="checkbox"
                  :value="team.value"
                  class="checkbox-input checkbox-sm"
                />
                <span :class="['badge badge-pill badge-sm', team.badgeClass]">{{ team.value }}</span>
              </label>
            </div>
          </fieldset>

          <fieldset class="flex flex-col gap-3">
            <legend class="text-sm font-semibold text-neutral-900">Role</legend>
            <div class="flex flex-col gap-2 pl-1 pt-1">
              <label
                v-for="(role, idx) in roleOptions"
                :key="role"
                :for="`demo-sld-role-${idx}-${uid}`"
                class="inline-flex items-center gap-2.5 text-sm font-medium text-neutral-700 cursor-pointer select-none"
              >
                <input
                  :id="`demo-sld-role-${idx}-${uid}`"
                  v-model="selectedRoles"
                  type="checkbox"
                  :value="role"
                  class="checkbox-input checkbox-sm"
                />
                <span>{{ role }}</span>
              </label>
            </div>
          </fieldset>
        </div>
      </SlideoutMenu>

      <!-- 2. Team members drawer -->
      <SlideoutMenu
        trigger-label="Open Team members"
        trigger-variant="secondary"
        title="Team members"
        close-label="Close team drawer"
        @close="handleTeamClose"
      >
        <div class="flex flex-col gap-5">
          <div class="input-field">
            <label :for="teamSearchId" class="sr-only">Search team members</label>
            <div class="input-control input-md px-3 gap-2">
              <Icon name="general/search-lg" size="md" class="text-neutral-400 shrink-0" />
              <input
                :id="teamSearchId"
                v-model="teamQuery"
                type="search"
                placeholder="Search members..."
                class="input-native text-sm"
              />
            </div>
          </div>

          <ul v-if="filteredMembers.length > 0" class="flex flex-col gap-3">
            <li
              v-for="member in filteredMembers"
              :key="member.name"
              class="flex items-center gap-3"
            >
              <div class="avatar avatar-md shrink-0">
                <img :src="member.avatar" :alt="member.name" class="avatar-img" />
              </div>
              <div class="min-w-0">
                <p class="text-sm font-semibold text-neutral-900 truncate">{{ member.name }}</p>
                <p class="text-sm text-neutral-600 truncate">{{ member.role }}</p>
              </div>
            </li>
          </ul>
          <p v-else class="text-sm text-neutral-600">
            No team members match “{{ teamQuery.trim() }}”.
          </p>
        </div>

        <template #footer="{ close }">
          <footer class="flex items-center justify-end gap-3 border-t border-neutral-200 bg-white px-6 py-4">
            <button type="button" class="btn btn-md btn-secondary" @click="close">Close</button>
          </footer>
        </template>
      </SlideoutMenu>

      <!-- 3. Notifications drawer -->
      <SlideoutMenu
        trigger-label="Open Notifications"
        trigger-variant="secondary"
        title="Notifications"
        subtitle="Manage when you'll receive notifications."
        confirm-label="Save"
        cancel-label="Cancel"
        close-label="Close notifications drawer"
        @confirm="handleNotificationsConfirm"
        @cancel="handleNotificationsCancel"
        @close="handleNotificationsClose"
      >
        <div class="flex flex-col gap-5">
          <div class="flex flex-col gap-2">
            <div>
              <p class="text-sm font-semibold text-neutral-900">Message mentions</p>
              <p class="text-xs text-neutral-600">I'm mentioned in a message or comment.</p>
            </div>
            <div class="btn-group btn-group-sm self-start" role="group" aria-label="Message mentions notification channel">
              <button
                v-for="option in notifOptions"
                :key="option"
                type="button"
                :class="['btn-group-item', mentionsPref === option && 'is-active']"
                :aria-pressed="String(mentionsPref === option)"
                @click="mentionsPref = option"
              >
                {{ option }}
              </button>
            </div>
          </div>

          <div class="flex flex-col gap-2">
            <div>
              <p class="text-sm font-semibold text-neutral-900">New projects</p>
              <p class="text-xs text-neutral-600">New projects are created on my team.</p>
            </div>
            <div class="btn-group btn-group-sm self-start" role="group" aria-label="New projects notification channel">
              <button
                v-for="option in notifOptions"
                :key="option"
                type="button"
                :class="['btn-group-item', newProjectsPref === option && 'is-active']"
                :aria-pressed="String(newProjectsPref === option)"
                @click="newProjectsPref = option"
              >
                {{ option }}
              </button>
            </div>
          </div>
        </div>
      </SlideoutMenu>

      <!-- 4. Order summary drawer -->
      <SlideoutMenu
        ref="orderDrawerRef"
        trigger-label="Open Order summary"
        trigger-variant="secondary"
        title="Order summary"
        close-label="Close order summary drawer"
        @close="handleOrderClose"
      >
        <div class="flex flex-col gap-5">
          <div class="flex items-center justify-between">
            <span class="badge badge-pill badge-sm badge-modern">4 items</span>
            <span class="text-xl font-semibold text-neutral-900">${{ ORDER_BASE.toFixed(2) }}</span>
          </div>

          <div class="input-field">
            <label :for="shippingId" class="input-label">Shipping method</label>
            <div class="input-control input-md px-3.5">
              <select
                :id="shippingId"
                v-model="shippingCost"
                class="input-native text-sm bg-transparent"
              >
                <option value="3.99">Express post + $3.99</option>
                <option value="0">Standard shipping (Free)</option>
                <option value="9.99">Next day + $9.99</option>
              </select>
            </div>
          </div>

          <div class="flex flex-col gap-1.5">
            <div class="flex items-end gap-2">
              <div class="input-field flex-1 min-w-0 w-auto">
                <label :for="promoInputId" class="input-label">Discount code (try FRIENDS or WELCOME20)</label>
                <div :class="['input-control input-md px-3.5', promoError && 'border-error-300']">
                  <input
                    :id="promoInputId"
                    v-model="promoInput"
                    type="text"
                    placeholder="Enter promo code"
                    :aria-invalid="promoError ? 'true' : undefined"
                    :aria-describedby="(promoError || promoSuccess) ? promoFeedbackId : undefined"
                    class="input-native text-sm"
                    @keydown.enter.prevent="applyPromoCode"
                  />
                </div>
              </div>
              <button type="button" class="btn btn-md btn-secondary shrink-0" @click="applyPromoCode">
                Apply
              </button>
            </div>
            <p
              v-if="promoError"
              :id="promoFeedbackId"
              role="alert"
              class="text-xs font-medium text-error-600"
            >
              {{ promoError }}
            </p>
            <p
              v-else-if="promoSuccess"
              :id="promoFeedbackId"
              class="text-xs font-medium text-success-700"
            >
              {{ promoSuccess }}
            </p>
          </div>

          <dl class="flex flex-col gap-2 text-sm border-t border-neutral-200 pt-4">
            <div class="flex items-center justify-between gap-2">
              <dt class="text-neutral-600 flex items-center gap-2">
                <span>Discount</span>
                <span v-if="appliedPromoCode" class="badge badge-pill badge-sm badge-modern">
                  {{ appliedPromoCode }}
                </span>
              </dt>
              <dd class="font-medium text-neutral-900">{{ discountLabel }}</dd>
            </div>
            <div class="flex items-center justify-between gap-2">
              <dt class="text-neutral-600">Shipping</dt>
              <dd class="font-medium text-neutral-900">{{ shippingLabel }}</dd>
            </div>
            <div class="flex items-center justify-between gap-2 pt-2 border-t border-neutral-200">
              <dt class="font-semibold text-neutral-900">Subtotal</dt>
              <dd class="text-base font-semibold text-neutral-900">${{ subtotal.toFixed(2) }}</dd>
            </div>
          </dl>
        </div>

        <template #footer>
          <footer class="border-t border-neutral-200 bg-white px-6 py-4">
            <button type="button" class="btn btn-lg btn-primary w-full" @click="handleCheckout">
              Continue to checkout
            </button>
          </footer>
        </template>
      </SlideoutMenu>
    </div>

    <span class="text-sm font-medium text-neutral-600" role="status" aria-live="polite">
      {{ status }}
    </span>
  </div>
</template>
