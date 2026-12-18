import { Show } from "solid-js"
import { ServerConnection, serverName, useServers } from "@/runtime/server/registry"

export function ServerBadge(props: { server: ServerConnection.Key }) {
  const servers = useServers()
  const description = () => {
    const conn = servers.list.find((item) => ServerConnection.key(item) === props.server)
    return conn?.displayName ? `${conn.displayName} · ${serverName(conn, true)}` : serverName(conn)
  }
  return (
    <Show when={servers.label(props.server)}>
      {(label) => (
        <bdi
          data-slot="server-badge"
          class="inline-flex h-4 shrink-0 items-center rounded-[4px] bg-v2-background-bg-layer-02 px-1 font-mono text-[10px] font-medium leading-none text-v2-text-text-muted"
          title={description()}
          aria-label={description()}
        >
          {label()}
        </bdi>
      )}
    </Show>
  )
}
