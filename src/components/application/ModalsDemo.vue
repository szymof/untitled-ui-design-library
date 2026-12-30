<script setup lang="ts">
import { ref, useId } from "vue";
import Modal, { type ModalActionPayload, type ModalClosePayload } from "@/components/application/Modal.vue";

const status = ref("Ready — click any trigger to open a modal.");
const loginEmail = ref("");
const loginPassword = ref("");
const loginModalRef = ref<InstanceType<typeof Modal> | null>(null);

const uid = useId();
const loginEmailId = `demo-modal-login-email-${uid}`;
const loginPasswordId = `demo-modal-login-password-${uid}`;

function withPreferenceSuffix(message: string, payload: ModalActionPayload | ModalClosePayload) {
  return payload.dontShowAgain ? `${message} (Don’t show again checked)` : message;
}

function handlePublishedConfirm(payload: ModalActionPayload) {
  status.value = withPreferenceSuffix("Confirmed: Blog post published", payload);
}

function handlePublishedCancel(payload: ModalActionPayload) {
  status.value = withPreferenceSuffix("Cancelled publish dialog", payload);
}

function handlePublishedClose(payload: ModalClosePayload) {
  if (payload.reason === "dismiss") {
    status.value = withPreferenceSuffix("Modal closed", payload);
  }
}

function handleUnsavedConfirm() {
  status.value = "Saved changes";
}

function handleUnsavedCancel() {
  status.value = "Discarded unsaved changes";
}

function handleDeleteConfirm() {
  status.value = "Deleted blog post";
}

function handleDeleteCancel() {
  status.value = "Cancelled deletion";
}

function handleGenericClose(payload: ModalClosePayload) {
  if (payload.reason === "dismiss") {
    status.value = "Modal closed";
  }
}

function handleLoginSubmit() {
  const email = loginEmail.value.trim() || "user";
  status.value = `Signed in as ${email}`;
  loginPassword.value = "";
  loginModalRef.value?.closeModal("confirm");
}

function handleLoginCancel() {
  status.value = "Closed sign-in modal";
  loginModalRef.value?.closeModal("cancel");
}
</script>

<template>
  <div class="bg-neutral-50 rounded-xl p-5 sm:p-6 border border-neutral-200/80 flex flex-wrap items-center justify-between gap-4 min-w-0">
    <div class="flex flex-wrap items-center gap-3">
      <!-- 1. Blog post published (Horizontal + Checkbox) -->
      <Modal
        variant="success"
        layout="horizontal"
        show-checkbox
        trigger-label="Open “Blog post published”"
        trigger-variant="primary"
        title="Blog post published"
        description="This blog post has been published. Team members will be able to edit this post and republish changes."
        confirm-label="Confirm"
        cancel-label="Cancel"
        @confirm="handlePublishedConfirm"
        @cancel="handlePublishedCancel"
        @close="handlePublishedClose"
      />

      <!-- 2. Unsaved changes (Modern) -->
      <Modal
        variant="modern"
        trigger-label="Open “Unsaved changes”"
        trigger-variant="secondary"
        title="Unsaved changes"
        description="Do you want to save or discard changes?"
        confirm-label="Save changes"
        cancel-label="Discard"
        @confirm="handleUnsavedConfirm"
        @cancel="handleUnsavedCancel"
        @close="handleGenericClose"
      />

      <!-- 3. Delete blog post (Destructive) -->
      <Modal
        variant="destructive"
        trigger-label="Open “Delete blog post”"
        trigger-variant="destructive-primary"
        title="Delete blog post"
        description="Are you sure you want to delete this post? This action cannot be undone."
        confirm-label="Delete"
        cancel-label="Cancel"
        @confirm="handleDeleteConfirm"
        @cancel="handleDeleteCancel"
        @close="handleGenericClose"
      />

      <!-- 4. Log in (Centered Auth Modal) -->
      <Modal
        ref="loginModalRef"
        header-align="center"
        hide-footer
        trigger-label="Open “Log in”"
        trigger-variant="secondary"
        title="Log in to your account"
        description="Welcome back! Please enter your details."
        @close="handleGenericClose"
      >
        <template #icon>
          <div
            class="size-10 rounded-lg bg-brand-600 text-white font-semibold text-lg inline-flex items-center justify-center shadow-xs"
            aria-hidden="true"
          >
            U
          </div>
        </template>

        <form class="flex flex-col gap-5" @submit.prevent="handleLoginSubmit">
          <div class="flex flex-col gap-4">
            <div class="flex flex-col gap-1.5">
              <label :for="loginEmailId" class="text-sm font-medium text-neutral-700 leading-5">Email</label>
              <div class="input-control input-md px-3.5">
                <input
                  :id="loginEmailId"
                  v-model="loginEmail"
                  type="email"
                  required
                  autocomplete="email"
                  class="input-native"
                  placeholder="Enter your email"
                />
              </div>
            </div>
            <div class="flex flex-col gap-1.5">
              <label :for="loginPasswordId" class="text-sm font-medium text-neutral-700 leading-5">Password</label>
              <div class="input-control input-md px-3.5">
                <input
                  :id="loginPasswordId"
                  v-model="loginPassword"
                  type="password"
                  required
                  autocomplete="current-password"
                  class="input-native"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <button type="submit" class="btn btn-lg btn-primary w-full">Sign in</button>
            <button type="button" class="btn btn-lg btn-secondary w-full" @click="handleLoginCancel">
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </div>

    <span class="text-sm font-medium text-neutral-600" role="status" aria-live="polite">
      {{ status }}
    </span>
  </div>
</template>
