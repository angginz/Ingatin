export const NOTE_COLORS = [
  {
    key: 'default',
    label: 'Default',
    cardClass:
      'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700',
    editorClass: 'bg-white dark:bg-zinc-900',
    swatchClass:
      'border-zinc-300 bg-white dark:border-zinc-600 dark:bg-zinc-800',
  },
  {
    key: 'amber',
    label: 'Amber',
    cardClass:
      'border-amber-200 bg-amber-50/90 hover:border-amber-300 dark:border-amber-900/60 dark:bg-amber-950/30 dark:hover:border-amber-700',
    editorClass: 'bg-amber-50/80 dark:bg-amber-950/40',
    swatchClass:
      'border-amber-300 bg-amber-200 dark:border-amber-700 dark:bg-amber-500',
  },
  {
    key: 'emerald',
    label: 'Emerald',
    cardClass:
      'border-emerald-200 bg-emerald-50/90 hover:border-emerald-300 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:hover:border-emerald-700',
    editorClass: 'bg-emerald-50/80 dark:bg-emerald-950/40',
    swatchClass:
      'border-emerald-300 bg-emerald-200 dark:border-emerald-700 dark:bg-emerald-500',
  },
  {
    key: 'sky',
    label: 'Sky',
    cardClass:
      'border-sky-200 bg-sky-50/90 hover:border-sky-300 dark:border-sky-900/60 dark:bg-sky-950/30 dark:hover:border-sky-700',
    editorClass: 'bg-sky-50/80 dark:bg-sky-950/40',
    swatchClass:
      'border-sky-300 bg-sky-200 dark:border-sky-700 dark:bg-sky-500',
  },
  {
    key: 'violet',
    label: 'Violet',
    cardClass:
      'border-violet-200 bg-violet-50/90 hover:border-violet-300 dark:border-violet-900/60 dark:bg-violet-950/30 dark:hover:border-violet-700',
    editorClass: 'bg-violet-50/80 dark:bg-violet-950/40',
    swatchClass:
      'border-violet-300 bg-violet-200 dark:border-violet-700 dark:bg-violet-500',
  },
  {
    key: 'rose',
    label: 'Rose',
    cardClass:
      'border-rose-200 bg-rose-50/90 hover:border-rose-300 dark:border-rose-900/60 dark:bg-rose-950/30 dark:hover:border-rose-700',
    editorClass: 'bg-rose-50/80 dark:bg-rose-950/40',
    swatchClass:
      'border-rose-300 bg-rose-200 dark:border-rose-700 dark:bg-rose-500',
  },
]

export function getNoteColor(colorKey) {
  return (
    NOTE_COLORS.find(color => color.key === colorKey) ??
    NOTE_COLORS[0]
  )
}
