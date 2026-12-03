<script setup>
import { ref } from 'vue'
import {
  Archive,
  Download,
  Pin,
  StickyNote,
  Tag,
  Trash2,
  Upload,
  X,
} from 'lucide-vue-next'

defineProps({
  activeView: {
    type: String,
    required: true,
  },

  counts: {
    type: Object,
    required: true,
  },

  availableTags: {
    type: Array,
    default: () => [],
  },

  selectedTag: {
    type: String,
    default: null,
  },

  mobileOpen: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits([
  'change-view',
  'select-tag',
  'export-notes',
  'import-notes',
  'close',
])

const fileInput = ref(null)

function triggerImport() {
  fileInput.value?.click()
}

function handleFileChange(event) {
  const file = event.target.files?.[0]
  if (!file) return

  emit('import-notes', file)
  event.target.value = ''
}

const menus = [
  {
    key: 'all',
    label: 'All Notes',
    icon: StickyNote,
  },
  {
    key: 'pinned',
    label: 'Pinned',
    icon: Pin,
  },
  {
    key: 'archive',
    label: 'Archive',
    icon: Archive,
  },
  {
    key: 'trash',
    label: 'Trash',
    icon: Trash2,
  },
]
</script>

<template>
  <aside
    :class="[
      `
        fixed inset-y-0 left-0 z-50
        flex w-72 flex-col
        border-r border-zinc-200
        bg-white
        transition-colors
        transition-transform
        duration-200

        dark:border-zinc-800
        dark:bg-zinc-900

        lg:static
        lg:translate-x-0
      `,
      mobileOpen
        ? 'translate-x-0'
        : '-translate-x-full',
    ]"
  >
    <div
      class="
        flex h-20
        items-center
        justify-between
        border-b border-zinc-100
        px-5

        dark:border-zinc-800
      "
    >
      <div>
        <h1
          class="
            text-base
            font-semibold
            text-zinc-900

            dark:text-zinc-100
          "
        >
          Ingetin
        </h1>

        <p
          class="
            text-xs
            text-zinc-400

            dark:text-zinc-500
          "
        >
          Personal workspace
        </p>
      </div>

      <button
        class="
          rounded-lg
          p-2
          text-zinc-500

          hover:bg-zinc-100

          dark:text-zinc-400
          dark:hover:bg-zinc-800

          lg:hidden
        "
        @click="$emit('close')"
      >
        <X :size="20" />
      </button>
    </div>

    <div class="flex-1 overflow-y-auto p-3">
      <nav>
        <button
          v-for="menu in menus"
          :key="menu.key"
          class="
            mb-1
            flex w-full
            items-center
            justify-between
            rounded-xl
            px-3
            py-2.5
            text-sm
            font-medium
            transition
          "
          :class="
            activeView === menu.key && !selectedTag
              ? `
                bg-zinc-900
                text-white

                dark:bg-zinc-100
                dark:text-zinc-900
              `
              : `
                text-zinc-600

                hover:bg-zinc-100
                hover:text-zinc-900

                dark:text-zinc-400
                dark:hover:bg-zinc-800
                dark:hover:text-zinc-100
              `
          "
          @click="
            $emit('change-view', menu.key);
            $emit('close');
          "
        >
          <span
            class="
              flex items-center
              gap-3
            "
          >
            <component
              :is="menu.icon"
              :size="18"
            />

            {{ menu.label }}
          </span>

          <span
            class="
              rounded-full
              px-2
              py-0.5
              text-xs
            "
            :class="
              activeView === menu.key && !selectedTag
                ? `
                  bg-white/15

                  dark:bg-zinc-900/10
                `
                : `
                  bg-zinc-100

                  dark:bg-zinc-800
                `
            "
          >
            {{ counts[menu.key] }}
          </span>
        </button>
      </nav>

      <div
        v-if="availableTags.length"
        class="mt-6 border-t border-zinc-100 pt-4 dark:border-zinc-800"
      >
        <div
          class="
            mb-2 flex items-center justify-between px-3
            text-xs font-semibold uppercase tracking-wider
            text-zinc-400 dark:text-zinc-500
          "
        >
          <span>Tags</span>

          <button
            v-if="selectedTag"
            class="
              text-[11px] font-medium normal-case tracking-normal
              text-zinc-500 hover:text-zinc-900
              dark:text-zinc-400 dark:hover:text-zinc-100
            "
            @click="$emit('select-tag', null)"
          >
            Clear
          </button>
        </div>

        <button
          v-for="tag in availableTags"
          :key="tag.name"
          class="
            mb-1 flex w-full items-center justify-between
            rounded-xl px-3 py-2 text-sm font-medium transition
          "
          :class="
            selectedTag === tag.name
              ? `
                bg-zinc-900 text-white
                dark:bg-zinc-100 dark:text-zinc-900
              `
              : `
                text-zinc-600
                hover:bg-zinc-100 hover:text-zinc-900
                dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100
              `
          "
          @click="
            $emit('select-tag', tag.name);
            $emit('close');
          "
        >
          <span class="flex min-w-0 items-center gap-2.5">
            <Tag :size="15" class="shrink-0" />
            <span class="truncate">{{ tag.name }}</span>
          </span>

          <span
            class="rounded-full px-2 py-0.5 text-xs"
            :class="
              selectedTag === tag.name
                ? 'bg-white/15 dark:bg-zinc-900/10'
                : 'bg-zinc-100 dark:bg-zinc-800'
            "
          >
            {{ tag.count }}
          </span>
        </button>
      </div>
    </div>

    <div
      class="
        border-t border-zinc-100 p-3
        dark:border-zinc-800
      "
    >
      <p
        class="
          mb-2 px-3 text-xs font-semibold uppercase tracking-wider
          text-zinc-400 dark:text-zinc-500
        "
      >
        Backup
      </p>

      <div class="grid grid-cols-2 gap-2">
        <button
          class="
            flex items-center justify-center gap-2
            rounded-xl border border-zinc-200 bg-white
            px-3 py-2 text-xs font-medium text-zinc-700
            transition hover:bg-zinc-50

            dark:border-zinc-700 dark:bg-zinc-800
            dark:text-zinc-200 dark:hover:bg-zinc-700
          "
          @click="$emit('export-notes')"
        >
          <Download :size="14" />
          Export
        </button>

        <button
          class="
            flex items-center justify-center gap-2
            rounded-xl border border-zinc-200 bg-white
            px-3 py-2 text-xs font-medium text-zinc-700
            transition hover:bg-zinc-50

            dark:border-zinc-700 dark:bg-zinc-800
            dark:text-zinc-200 dark:hover:bg-zinc-700
          "
          @click="triggerImport"
        >
          <Upload :size="14" />
          Import
        </button>
      </div>

      <input
        ref="fileInput"
        type="file"
        accept=".json,application/json"
        class="hidden"
        @change="handleFileChange"
      >
    </div>
  </aside>
</template>