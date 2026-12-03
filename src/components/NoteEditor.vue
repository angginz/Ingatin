<script setup>
import {
  nextTick,
  ref,
  watch,
} from 'vue'

import {
  Check,
  CheckSquare,
  FileText,
  Plus,
  Trash2,
  X,
} from 'lucide-vue-next'

import { NOTE_COLORS, getNoteColor } from '../utils/noteColors'

const props = defineProps({
  note: {
    type: Object,
    required: true,
  },

  saveState: {
    type: String,
    default: 'saved',
  },
})

const emit = defineEmits([
  'close',
  'update',
  'update-tags',
  'delete',
])

const titleInput = ref(null)
const itemInputs = ref([])

watch(
  () => props.note.id,
  async () => {
    await nextTick()

    titleInput.value?.focus()
  },
  {
    immediate: true,
  }
)

function updateField(field, value) {
  emit(
    'update',
    props.note.id,
    {
      [field]: value,
    }
  )
}

function switchType(nextType) {
  const currentType = props.note.type === 'checklist' ? 'checklist' : 'text'
  if (nextType === currentType) return

  if (nextType === 'checklist') {
    const existingItems = props.note.items ?? []
    const items = existingItems.length
      ? existingItems
      : (props.note.content ?? '')
          .split(/\r?\n/)
          .map(line => line.trim())
          .filter(Boolean)
          .map(text => ({
            id: crypto.randomUUID(),
            text,
            done: false,
          }))

    emit('update', props.note.id, {
      type: 'checklist',
      items: items.length
        ? items
        : [{ id: crypto.randomUUID(), text: '', done: false }],
    })
    return
  }

  const content =
    props.note.content?.trim() || !(props.note.items?.length)
      ? props.note.content
      : props.note.items
          .map(item => item.text)
          .filter(Boolean)
          .join('\n')

  emit('update', props.note.id, {
    type: 'text',
    content,
  })
}

function toggleItem(itemId) {
  const items = (props.note.items ?? []).map(item =>
    item.id === itemId ? { ...item, done: !item.done } : item
  )
  updateField('items', items)
}

function updateItemText(itemId, text) {
  const items = (props.note.items ?? []).map(item =>
    item.id === itemId ? { ...item, text } : item
  )
  updateField('items', items)
}

async function addChecklistItem(afterIndex = null) {
  const current = [...(props.note.items ?? [])]
  const insertAt = afterIndex === null ? current.length : afterIndex + 1

  current.splice(insertAt, 0, {
    id: crypto.randomUUID(),
    text: '',
    done: false,
  })

  updateField('items', current)
  await nextTick()
  itemInputs.value[insertAt]?.focus()
}

function removeChecklistItem(itemId) {
  const items = (props.note.items ?? []).filter(item => item.id !== itemId)
  updateField('items', items)
}

function updateTags(event) {
  const tags = event.target.value
    .split(',')
    .map(tag => tag.trim())
    .filter(Boolean)

  emit(
    'update-tags',
    props.note.id,
    tags
  )
}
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
        max-h-[90vh]
        w-full
        max-w-3xl
        flex-col
        overflow-hidden
        rounded-3xl
        shadow-2xl
      "
      :class="getNoteColor(note.color).editorClass"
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
        <div
          class="
            flex
            items-center
            gap-2
          "
        >
          <span
            class="
              text-sm
              font-medium
              text-zinc-500

              dark:text-zinc-400
            "
          >
            Editing note
          </span>

          <span
            class="
              flex
              items-center
              gap-1
              text-xs
              text-zinc-400
            "
          >
            <template
              v-if="saveState === 'saving'"
            >
              Saving...
            </template>

            <template v-else>
              <Check :size="13" />
              Saved
            </template>
          </span>
        </div>

        <div class="flex items-center gap-1">
          <div
            class="
              mr-2 flex rounded-xl border border-zinc-200
              bg-zinc-50 p-0.5
              dark:border-zinc-700 dark:bg-zinc-800/70
            "
          >
            <button
              type="button"
              class="
                flex items-center gap-1.5 rounded-lg px-2.5 py-1
                text-xs font-medium transition
              "
              :class="
                note.type !== 'checklist'
                  ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
              "
              title="Text note"
              @click="switchType('text')"
            >
              <FileText :size="14" />
              <span class="hidden sm:inline">Note</span>
            </button>

            <button
              type="button"
              class="
                flex items-center gap-1.5 rounded-lg px-2.5 py-1
                text-xs font-medium transition
              "
              :class="
                note.type === 'checklist'
                  ? 'bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200'
              "
              title="Checklist"
              @click="switchType('checklist')"
            >
              <CheckSquare :size="14" />
              <span class="hidden sm:inline">Checklist</span>
            </button>
          </div>

          <button
            class="
              rounded-lg
              p-2
              text-zinc-500

              hover:bg-red-50
              hover:text-red-600

              dark:text-zinc-400
              dark:hover:bg-red-950/30
              dark:hover:text-red-400
            "
            title="Move to trash"
            @click="
              $emit(
                'delete',
                note.id
              )
            "
          >
            <Trash2 :size="18" />
          </button>

          <button
            class="
              rounded-lg
              p-2
              text-zinc-500

              hover:bg-zinc-100
              hover:text-zinc-900

              dark:text-zinc-400
              dark:hover:bg-zinc-800
              dark:hover:text-zinc-100
            "
            title="Close"
            @click="$emit('close')"
          >
            <X :size="20" />
          </button>
        </div>
      </header>

      <div
        class="
          flex
          flex-1
          flex-col
          overflow-auto
          p-6
        "
      >
        <input
          ref="titleInput"
          :value="note.title"
          class="
            mb-4
            w-full
            border-0
            bg-transparent
            text-2xl
            font-semibold
            text-zinc-900
            outline-none

            placeholder:text-zinc-300

            dark:text-zinc-100
            dark:placeholder:text-zinc-700
          "
          placeholder="Note title"
          @input="
            updateField(
              'title',
              $event.target.value
            )
          "
        >

        <div
          v-if="note.type === 'checklist'"
          class="min-h-80 flex-1 space-y-2"
        >
          <div
            v-for="(item, index) in note.items"
            :key="item.id"
            class="group flex items-center gap-3 rounded-xl px-1 py-1"
          >
            <button
              type="button"
              class="
                flex h-5 w-5 shrink-0 items-center justify-center
                rounded-md border transition
              "
              :class="
                item.done
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border-zinc-300 bg-white/80 hover:border-zinc-500 dark:border-zinc-600 dark:bg-zinc-800/80 dark:hover:border-zinc-400'
              "
              @click="toggleItem(item.id)"
            >
              <Check v-if="item.done" :size="13" />
            </button>

            <input
              :ref="el => { itemInputs[index] = el }"
              :value="item.text"
              type="text"
              placeholder="List item..."
              class="
                min-w-0 flex-1 border-0 bg-transparent text-base
                outline-none placeholder:text-zinc-300
                dark:placeholder:text-zinc-600
              "
              :class="
                item.done
                  ? 'text-zinc-400 line-through dark:text-zinc-500'
                  : 'text-zinc-700 dark:text-zinc-200'
              "
              @input="updateItemText(item.id, $event.target.value)"
              @keydown.enter.prevent="addChecklistItem(index)"
            >

            <button
              type="button"
              class="
                rounded-lg p-1 text-zinc-400 opacity-0 transition
                hover:bg-zinc-200/60 hover:text-zinc-700
                group-hover:opacity-100 focus:opacity-100
                dark:hover:bg-zinc-800 dark:hover:text-zinc-200
              "
              title="Remove item"
              @click="removeChecklistItem(item.id)"
            >
              <X :size="15" />
            </button>
          </div>

          <button
            type="button"
            class="
              mt-2 flex items-center gap-2 rounded-xl px-2 py-2
              text-sm font-medium text-zinc-500 transition
              hover:bg-zinc-900/5 hover:text-zinc-800
              dark:text-zinc-400 dark:hover:bg-white/5 dark:hover:text-zinc-200
            "
            @click="addChecklistItem()"
          >
            <Plus :size="16" />
            Add item
          </button>
        </div>

        <textarea
          v-else
          :value="note.content"
          class="
            min-h-80
            flex-1
            resize-none
            border-0
            bg-transparent
            text-base
            leading-7
            text-zinc-700
            outline-none

            placeholder:text-zinc-300

            dark:text-zinc-300
            dark:placeholder:text-zinc-700
          "
          placeholder="Start writing..."
          @input="
            updateField(
              'content',
              $event.target.value
            )
          "
        />
      </div>

      <div
        class="
          space-y-4
          border-t
          border-zinc-100
          px-6
          py-4

          dark:border-zinc-800
        "
      >
        <div>
          <span
            class="
              mb-2
              block
              text-xs
              font-medium
              text-zinc-500

              dark:text-zinc-400
            "
          >
            Color
          </span>

          <div class="flex flex-wrap items-center gap-2">
            <button
              v-for="color in NOTE_COLORS"
              :key="color.key"
              type="button"
              :title="color.label"
              class="
                flex h-7 w-7 items-center justify-center
                rounded-full border transition
              "
              :class="[
                color.swatchClass,
                (note.color || 'default') === color.key
                  ? 'ring-2 ring-zinc-900 ring-offset-2 dark:ring-zinc-100 dark:ring-offset-zinc-900'
                  : 'hover:scale-110',
              ]"
              @click="updateField('color', color.key)"
            >
              <Check
                v-if="(note.color || 'default') === color.key"
                :size="13"
                class="text-zinc-800 dark:text-zinc-100"
              />
            </button>
          </div>
        </div>

        <div>
          <label
            class="
              mb-2
              block
              text-xs
              font-medium
              text-zinc-500

              dark:text-zinc-400
            "
          >
            Tags
          </label>

          <input
            :value="note.tags?.join(', ')"
            type="text"
            placeholder="work, idea, personal"
            class="
              w-full
              rounded-xl
              border
              border-zinc-200
              bg-white/80
              px-3
              py-2.5
              text-sm
              text-zinc-900
              outline-none

              focus:border-zinc-400

              dark:border-zinc-700
              dark:bg-zinc-800/80
              dark:text-zinc-100
            "
            @change="updateTags"
          >
        </div>
      </div>
    </div>
  </div>
</template>