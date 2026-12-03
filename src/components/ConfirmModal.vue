<script setup>
import { AlertTriangle, X } from 'lucide-vue-next'

defineProps({
  title: {
    type: String,
    default: 'Confirm action',
  },

  message: {
    type: String,
    required: true,
  },

  confirmLabel: {
    type: String,
    default: 'Confirm',
  },

  cancelLabel: {
    type: String,
    default: 'Cancel',
  },

  danger: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['confirm', 'cancel'])
</script>

<template>
  <div
    class="
      fixed inset-0 z-50
      flex items-center justify-center
      bg-black/30
      p-4
      backdrop-blur-sm

      dark:bg-black/60
    "
    @click.self="$emit('cancel')"
  >
    <div
      class="
        w-full
        max-w-md
        overflow-hidden
        rounded-3xl
        border
        border-zinc-200
        bg-white
        p-6
        shadow-2xl

        dark:border-zinc-800
        dark:bg-zinc-900
      "
      role="dialog"
      aria-modal="true"
    >
      <div class="flex items-start justify-between gap-4">
        <div class="flex items-start gap-3">
          <div
            class="
              flex h-10 w-10
              shrink-0
              items-center justify-center
              rounded-2xl
            "
            :class="
              danger
                ? 'bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400'
                : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
            "
          >
            <AlertTriangle :size="20" />
          </div>

          <div>
            <h3
              class="
                text-base font-semibold
                text-zinc-900
                dark:text-zinc-100
              "
            >
              {{ title }}
            </h3>

            <p
              class="
                mt-1.5
                text-sm leading-6
                text-zinc-500
                dark:text-zinc-400
              "
            >
              {{ message }}
            </p>
          </div>
        </div>

        <button
          class="
            rounded-lg
            p-1.5
            text-zinc-400
            transition
            hover:bg-zinc-100
            hover:text-zinc-600

            dark:hover:bg-zinc-800
            dark:hover:text-zinc-200
          "
          @click="$emit('cancel')"
        >
          <X :size="18" />
        </button>
      </div>

      <div class="mt-6 flex justify-end gap-2">
        <button
          class="
            rounded-xl
            border
            border-zinc-200
            bg-white
            px-4 py-2
            text-sm font-medium
            text-zinc-700
            transition
            hover:bg-zinc-50

            dark:border-zinc-700
            dark:bg-zinc-800
            dark:text-zinc-200
            dark:hover:bg-zinc-700
          "
          @click="$emit('cancel')"
        >
          {{ cancelLabel }}
        </button>

        <button
          class="
            rounded-xl
            px-4 py-2
            text-sm font-medium
            text-white
            transition
          "
          :class="
            danger
              ? 'bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-500'
              : 'bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white'
          "
          @click="$emit('confirm')"
        >
          {{ confirmLabel }}
        </button>
      </div>
    </div>
  </div>
</template>
