<script setup>
import { HelpCircle, X } from 'lucide-vue-next'

defineEmits(['close'])

const tips = [
  {
    title: 'Auto title & Autosave',
    description:
      'Changes save automatically. Leave the title empty and close the editor to generate one from the first line.',
  },
  {
    title: 'Colors, Tags & Checklist',
    description:
      'Switch between text or checklist mode, pick a card color inside the editor, or add comma-separated tags to filter from the sidebar.',
  },
  {
    title: 'Pin, Duplicate & Trash (30 Days)',
    description:
      'Use the ⋯ menu to pin, duplicate, or archive. Notes in Trash are automatically deleted permanently after 30 days.',
  },
  {
    title: 'JSON Backup',
    description:
      'Notes stay locally in your browser. Use Export and Import in the sidebar to back up or restore your data.',
  },
]

const shortcuts = [
  { key: 'N', action: 'New note' },
  { key: '/', action: 'Focus search' },
  { key: '?', action: 'Open quick guide' },
  { key: 'Esc', action: 'Close modal / clear selection' },
  { key: 'Alt + N', action: 'New note anytime' },
]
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
    @click.self="$emit('close')"
  >
    <div
      class="
        flex
        max-h-[85vh]
        w-full
        max-w-lg
        flex-col
        overflow-hidden
        rounded-3xl
        border
        border-zinc-200
        bg-white
        shadow-2xl

        dark:border-zinc-800
        dark:bg-zinc-900
      "
      role="dialog"
      aria-modal="true"
      aria-label="Quick guide"
    >
      <header
        class="
          flex
          items-center
          justify-between
          border-b
          border-zinc-100
          px-6
          py-4

          dark:border-zinc-800
        "
      >
        <div class="flex items-center gap-2.5">
          <HelpCircle
            :size="18"
            class="text-zinc-500 dark:text-zinc-400"
          />
          <h2
            class="
              text-base font-semibold
              text-zinc-900
              dark:text-zinc-100
            "
          >
            Quick Guide
          </h2>
        </div>

        <button
          class="
            rounded-lg
            p-1.5
            text-zinc-400
            transition
            hover:bg-zinc-100
            hover:text-zinc-700

            dark:hover:bg-zinc-800
            dark:hover:text-zinc-200
          "
          title="Close"
          @click="$emit('close')"
        >
          <X :size="18" />
        </button>
      </header>

      <div class="space-y-6 overflow-y-auto px-6 py-5">
        <div class="grid gap-3">
          <div
            v-for="tip in tips"
            :key="tip.title"
            class="
              rounded-2xl
              border
              border-zinc-100
              bg-zinc-50/70
              px-4
              py-3

              dark:border-zinc-800
              dark:bg-zinc-800/40
            "
          >
            <h3
              class="
                text-sm font-medium
                text-zinc-900
                dark:text-zinc-100
              "
            >
              {{ tip.title }}
            </h3>
            <p
              class="
                mt-1
                text-xs leading-5
                text-zinc-500
                dark:text-zinc-400
              "
            >
              {{ tip.description }}
            </p>
          </div>
        </div>

        <div>
          <h3
            class="
              mb-2.5
              text-xs font-semibold uppercase tracking-wider
              text-zinc-400
              dark:text-zinc-500
            "
          >
            Keyboard Shortcuts
          </h3>

          <div
            class="
              divide-y divide-zinc-100
              rounded-2xl border border-zinc-100
              dark:divide-zinc-800 dark:border-zinc-800
            "
          >
            <div
              v-for="item in shortcuts"
              :key="item.key"
              class="
                flex items-center justify-between
                px-4 py-2.5 text-sm
              "
            >
              <span class="text-xs text-zinc-600 dark:text-zinc-300">
                {{ item.action }}
              </span>

              <kbd
                class="
                  rounded-lg border border-zinc-200
                  bg-zinc-50 px-2 py-0.5
                  font-mono text-xs text-zinc-700

                  dark:border-zinc-700 dark:bg-zinc-800
                  dark:text-zinc-300
                "
              >
                {{ item.key }}
              </kbd>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
