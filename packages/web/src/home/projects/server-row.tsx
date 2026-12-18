import { Show } from "solid-js"
import { base64Encode } from "@opencode/util/encode"
import { appHref } from "@/shell/routes/base"
import { Icon } from "@ikanban/ui/icon"
import { IconButton } from "@ikanban/ui/icon-button"
import { Tooltip } from "@ikanban/ui/tooltip"
import { ServerConnection, serverName } from "@/runtime/server/registry"
import type { ServerHealth } from "@/runtime/server/health"
import { ServerHealthIndicator } from "@/servers/registry/row"
import { ServerBadge } from "@/servers/registry/badge"
import { HomeProjectNavButton } from "./nav-parts"
import type { HomeProjectsViewProps } from "./view-types"

export function HomeServerRow(props: {
  language: HomeProjectsViewProps["language"]
  projectsForServer: HomeProjectsViewProps["projectsForServer"]
  onFocusServer: HomeProjectsViewProps["onFocusServer"]
  onToggleCollapsed: HomeProjectsViewProps["onToggleCollapsed"]
  onChooseProject: HomeProjectsViewProps["onChooseProject"]
  server: ServerConnection.Http
  selected: boolean
  collapsed: boolean
  health: ServerHealth | undefined
}) {
  const healthy = () => !!props.health?.healthy
  const canToggle = () => healthy() && props.projectsForServer(props.server).length > 0
  const toggleLabel = () =>
    `${props.language.t(props.collapsed ? "home.server.expand" : "home.server.collapse")}: ${serverName(props.server)}`
  return (
    <div
      class="group/server relative flex h-7 w-full min-w-0 items-center rounded-[6px]"
      data-home-row
      data-dimmed={!healthy()}
      data-selected={props.selected ? "" : undefined}
    >
      <button
        type="button"
        data-action="home-server-collapse"
        class="inline-flex size-7 shrink-0 items-center justify-center rounded-[4px] text-v2-icon-icon-muted enabled:hover:text-v2-icon-icon-base focus-visible:outline-2 focus-visible:outline-offset-[-2px] disabled:opacity-40"
        aria-label={toggleLabel()}
        title={toggleLabel()}
        disabled={!canToggle()}
        aria-expanded={canToggle() ? !props.collapsed : undefined}
        onClick={() => props.onToggleCollapsed(props.server)}
      >
        <Icon
          name="chevron-down"
          size="small"
          class="transition-transform duration-150 ease-in-out"
          style={{ transform: `rotate(${props.collapsed || !canToggle() ? -90 : 0}deg)` }}
        />
      </button>
      <HomeProjectNavButton
        type="button"
        class="flex-1 ps-0"
        data-selected={props.selected ? "" : undefined}
        disabled={!healthy()}
        onClick={() => props.onFocusServer(props.server)}
      >
        <div class="flex size-4 shrink-0 items-center justify-center -mr-0.5">
          <ServerHealthIndicator health={props.health} />
        </div>
        <ServerBadge server={ServerConnection.key(props.server)} />
        <span
          data-slot="home-row-label"
          class="flex min-w-0 flex-1 items-center gap-1"
          classList={{ "opacity-60": !healthy() }}
        >
          <span class="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap">
            {props.server.displayName ?? new URL(props.server.http.url).host}
          </span>
          <Show when={props.server.label}>
            {(label) => (
              <span
                class={`
                shrink-0 rounded-[3px] border border-v2-border-border-base px-1 py-0.5
                text-[9px] leading-none text-v2-text-text-muted
              `}
              >
                {label()}
              </span>
            )}
          </Show>
        </span>
      </HomeProjectNavButton>
      <div
        data-slot="home-row-actions"
        class={`
        hover-reveal absolute bottom-0 right-1 top-0 flex items-center gap-1 rounded-r-[6px] pl-2
        group-hover/server:opacity-100 focus-within:opacity-100
      `}
      >
        <a
          class="flex size-5 items-center justify-center rounded-[4px] text-v2-icon-icon-muted hover:bg-v2-overlay-simple-overlay-hover"
          href={appHref(`/?server=${encodeURIComponent(base64Encode(ServerConnection.key(props.server)))}`)}
          target="_blank"
          rel="noopener noreferrer"
          title={props.language.t("dialog.server.openTab")}
          aria-label={props.language.t("dialog.server.openTab")}
        >
          <Icon name="arrow-up-right" size="small" />
        </a>
        <Tooltip class="flex shrink-0 items-center" placement="bottom" value={props.language.t("home.project.add")}>
          <IconButton
            data-action="home-add-project"
            variant="ghost-muted"
            size="small"
            icon={<Icon name="folder-add-left" />}
            aria-label={props.language.t("home.project.add")}
            disabled={props.health?.healthy === false}
            onClick={() => props.onChooseProject(props.server)}
          />
        </Tooltip>
      </div>
    </div>
  )
}
