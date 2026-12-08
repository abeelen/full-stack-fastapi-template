import { AxiosError } from "axios"
import { describe, expect, it } from "vitest"

import { extractErrorMessage, getInitials } from "@/utils"

function axiosErrorWith(data: unknown) {
  return new AxiosError("Request failed", "ERR_BAD_REQUEST", undefined, undefined, {
    data,
    status: 400,
    statusText: "Bad Request",
    headers: {},
    config: {} as never,
  })
}

describe("extractErrorMessage", () => {
  it("returns a string `detail` as is", () => {
    expect(extractErrorMessage(axiosErrorWith({ detail: "Incorrect email or password" }))).toBe(
      "Incorrect email or password",
    )
  })

  it("returns the first validation message of a list `detail`", () => {
    const error = axiosErrorWith({ detail: [{ msg: "value is not a valid email" }, { msg: "x" }] })
    expect(extractErrorMessage(error)).toBe("value is not a valid email")
  })

  it("falls back to the axios message", () => {
    expect(extractErrorMessage(axiosErrorWith({}))).toBe("Request failed")
  })

  it("returns a generic message for non-axios errors", () => {
    expect(extractErrorMessage(new Error("boom"))).toBe("Something went wrong.")
  })
})

describe("getInitials", () => {
  it("uses the first two words, upper-cased", () => {
    expect(getInitials("ada king lovelace")).toBe("AK")
  })

  it("handles a single word", () => {
    expect(getInitials("Alex")).toBe("A")
  })
})
