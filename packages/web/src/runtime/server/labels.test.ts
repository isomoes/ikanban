import { expect, test } from "bun:test"
import { serverLabels } from "./labels"

test("single-server views don't repeat the server", () => {
  expect(serverLabels([{ key: "a", name: "Build" }]).size).toBe(0)
})

test("short server identifiers distinguish machine numbers, IPs and duplicate aliases", () => {
  const labels = serverLabels([
    { key: "a", name: "开发机-01" },
    { key: "b", name: "开发机-02" },
    { key: "c", name: "192.168.0.109" },
    { key: "d", name: "dev" },
    { key: "e", name: "DEV" },
    { key: "f", name: "D2" },
  ])
  expect(labels.get("a")).toBe("开01")
  expect(labels.get("b")).toBe("开02")
  expect(labels.get("c")).toBe("109")
  expect(new Set(labels.values()).size).toBe(6)
})
