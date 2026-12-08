import { AxiosError } from "axios"

export function extractErrorMessage(err: unknown): string {
  if (err instanceof AxiosError) {
    const detail = (err.response?.data as { detail?: unknown } | undefined)?.detail
    if (Array.isArray(detail) && detail.length > 0) {
      return String(detail[0].msg)
    }
    if (typeof detail === "string") {
      return detail
    }
    return err.message
  }
  return "Something went wrong."
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase()
}
