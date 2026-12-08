import { reactive } from "vue"

export type ToastKind = "success" | "error"

export interface Toast {
  id: number
  kind: ToastKind
  title: string
  description: string
}

const TOAST_DURATION_MS = 5000

// Module-level state: a single queue shared by the whole app
const toasts = reactive<Toast[]>([])
let nextId = 0

function dismiss(id: number) {
  const index = toasts.findIndex((toast) => toast.id === id)
  if (index !== -1) toasts.splice(index, 1)
}

function push(kind: ToastKind, title: string, description: string) {
  const id = nextId++
  toasts.push({ id, kind, title, description })
  setTimeout(() => dismiss(id), TOAST_DURATION_MS)
}

export function useToast() {
  return {
    toasts,
    dismiss,
    showSuccessToast: (description: string) => push("success", "Success!", description),
    showErrorToast: (description: string) => push("error", "Something went wrong!", description),
  }
}
