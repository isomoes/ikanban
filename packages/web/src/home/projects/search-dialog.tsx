import { useDialog } from "@ikanban/ui/context/dialog"
import { useLanguage } from "@/runtime/i18n/language"
import { ServerConnection, serverName, useServers } from "@/runtime/server/registry"
import { useGlobal } from "@/runtime/server/runtime"
import { useTabs } from "@/shell/tabs/tabs"
import { displayName } from "@/shell/layout/helpers"
import { CommandPaletteView } from "@/shell/commands/dialog"
import { searchProjects } from "@/workspaces/project-search"
import type { CommandPaletteEntry } from "@/shell/commands/palette"
import type { LocalProject } from "@/shell/state/layout"

export function NewSessionProjectSearch(props: { server?: ServerConnection.Key }) {
  const global = useGlobal()
  const tabs = useTabs()
  return (
    <HomeProjectSearch
      servers={() =>
        global.servers.list().filter((conn) => {
          const key = ServerConnection.key(conn)
          return (!props.server || key === props.server) && global.servers.health[key]?.healthy !== false
        })
      }
      projects={(conn) => global.ensureServerCtx(conn).projects.list()}
      onSelect={(conn, directory) => {
        const server = ServerConnection.key(conn)
        if (global.servers.health[server]?.healthy === false) return
        global.ensureServerCtx(conn).projects.touch(directory)
        void tabs.newDraft({ server, directory })
      }}
    />
  )
}

export function HomeProjectSearch(props: {
  servers: () => ServerConnection.Http[]
  projects: (server: ServerConnection.Http) => LocalProject[]
  onSelect: (server: ServerConnection.Http, directory: string) => void
}) {
  const dialog = useDialog()
  const language = useLanguage()
  const servers = useServers()
  const entries = () =>
    props.servers().flatMap((server) => {
      const key = ServerConnection.key(server)
      const label = servers.label(key)
      return props.projects(server).map((project) => {
        const title = displayName(project)
        const entry: CommandPaletteEntry = {
          id: `project:${key}:${project.worktree}`,
          server: key,
          type: "command",
          title,
          description: project.worktree,
          category: language.t("command.category.project"),
          option: {
            id: project.worktree,
            title,
            onSelect: () => props.onSelect(server, project.worktree),
          },
        }
        return { entry, name: label ? `${label} ${serverName(server)} ${title}` : title, worktree: project.worktree }
      })
    })

  return (
    <CommandPaletteView
      placeholder={language.t("session.new.project.search")}
      items={(query) => searchProjects(entries(), query).map((item) => item.entry)}
      sources={[]}
      highlight={() => {}}
      select={(entry) => {
        if (!entry) return
        dialog.close()
        void entry.option?.onSelect?.("palette")
      }}
      close={() => dialog.close()}
    />
  )
}
