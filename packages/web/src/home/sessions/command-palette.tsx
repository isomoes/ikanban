import { useDialog } from "@ikanban/ui/context/dialog"
import { createMemo, onCleanup } from "solid-js"
import { commandPaletteOptions, useCommand } from "@/shell/commands/command"
import { useLanguage } from "@/runtime/i18n/language"
import { ServerConnection } from "@/runtime/server/registry"
import {
  createCommandPaletteCommandEntry,
  createPaletteSessions,
  type CommandPaletteEntry,
} from "@/shell/commands/palette"
import { CommandPaletteView, matchesCommandPaletteEntry } from "@/shell/commands/dialog"

export function HomeCommandPalette(props: { server: ServerConnection.Http }) {
  const command = useCommand()
  const dialog = useDialog()
  const language = useLanguage()
  const state = { cleanup: undefined as (() => void) | void, committed: false }
  const commandEntries = createMemo(() => {
    const category = language.t("palette.group.commands")
    return commandPaletteOptions(command.options).map((option) => createCommandPaletteCommandEntry(option, category))
  })
  const sessions = createPaletteSessions(ServerConnection.key(props.server))

  const highlight = (item: CommandPaletteEntry | undefined) => {
    state.cleanup?.()
    state.cleanup = undefined
    if (item?.type !== "command") return
    state.cleanup = item.option?.onHighlight?.()
  }
  const select = (item: CommandPaletteEntry | undefined) => {
    if (!item) return
    state.committed = true
    state.cleanup = undefined
    dialog.close()
    if (item.type === "command") {
      void item.option?.onSelect?.("palette")
      return
    }
    if (item.type === "session") sessions.select(item)
  }
  const items = (query: string) => {
    if (!query) return commandEntries().slice(0, 5)
    return commandEntries().filter((entry) => matchesCommandPaletteEntry(entry, query))
  }

  onCleanup(() => {
    if (state.committed) return
    state.cleanup?.()
  })

  return (
    <CommandPaletteView
      placeholder={language.t("palette.search.placeholder.home")}
      items={items}
      sources={sessions.sources}
      highlight={highlight}
      select={select}
      close={() => dialog.close()}
    />
  )
}
