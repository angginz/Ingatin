const STORAGE_KEY = 'notes'
const SEEDED_KEY = 'notes-starter-seeded'

function createStarterNote() {
  const now = new Date().toISOString()

  return {
    id: crypto.randomUUID(),
    title: 'Welcome to Ingatin',
    content: [
      'A fast, local-first space for your notes — saved directly in your browser.',
      '',
      'Quick tips:',
      '• Leave the title blank and close the editor to auto-generate a title.',
      '• Add comma-separated tags below a note to filter them from the sidebar.',
      '• Pick note colors in the editor, or duplicate notes from the ⋯ menu.',
      '• Use Export / Import in the sidebar to back up your notes as JSON.',
      '• Press ? anytime to view shortcuts and the full quick guide.',
    ].join('\n'),
    tags: ['guide', 'welcome'],
    color: 'sky',
    pinned: true,
    archived: false,
    deletedAt: null,
    createdAt: now,
    updatedAt: now,
  }
}

export function loadNotes() {
  try {
    const storedNotes =
      localStorage.getItem(STORAGE_KEY)

    if (!storedNotes) {
      if (!localStorage.getItem(SEEDED_KEY)) {
        const starter = [createStarterNote()]
        localStorage.setItem(SEEDED_KEY, '1')
        saveNotes(starter)
        return starter
      }

      return []
    }

    localStorage.setItem(SEEDED_KEY, '1')

    const parsed = JSON.parse(
      storedNotes
    )

    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed.map(normalizeNote)
  } catch (error) {
    console.error(
      'Failed to load notes:',
      error
    )

    return []
  }
}

function normalizeChecklistItems(items) {
  if (!Array.isArray(items)) {
    return []
  }

  return items
    .filter(item => item && typeof item === 'object')
    .map(item => ({
      id: item.id || crypto.randomUUID(),
      text: typeof item.text === 'string' ? item.text : '',
      done: Boolean(item.done),
    }))
}

export function normalizeNote(note) {
  const now = new Date().toISOString()

  if (typeof note === 'string') {
    return {
      id: crypto.randomUUID(),
      title: createTitle(note),
      content: note,
      type: 'text',
      items: [],
      tags: [],
      color: 'default',
      pinned: false,
      archived: false,
      deletedAt: null,
      createdAt: now,
      updatedAt: now,
    }
  }

  return {
    ...note,
    id: note.id || crypto.randomUUID(),
    title: note.title ?? '',
    content: note.content ?? '',
    type: note.type === 'checklist' ? 'checklist' : 'text',
    items: normalizeChecklistItems(note.items),
    tags: Array.isArray(note.tags) ? note.tags : [],
    color: note.color ?? 'default',
    pinned: note.pinned ?? false,
    archived: note.archived ?? false,
    deletedAt: note.deletedAt ?? null,
    createdAt: note.createdAt ?? now,
    updatedAt: note.updatedAt ?? now,
  }
}

export function saveNotes(notes) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(notes)
    )
  } catch (error) {
    console.error(
      'Failed to save notes:',
      error
    )
  }
}

export function parseImportedNotes(jsonText) {
  const parsed = JSON.parse(jsonText)
  const rawNotes = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.notes)
      ? parsed.notes
      : null

  if (!rawNotes) {
    throw new Error('Invalid backup format')
  }

  return rawNotes
    .filter(
      item =>
        typeof item === 'string' ||
        (item && typeof item === 'object')
    )
    .map(normalizeNote)
}

export function createTitle(content) {
  const firstLine = (content ?? '')
    .split(/\r?\n/)
    .map(line => line.trim())
    .find(Boolean)

  if (!firstLine) {
    return ''
  }

  return firstLine.length > 50
    ? `${firstLine.slice(0, 50)}...`
    : firstLine
}