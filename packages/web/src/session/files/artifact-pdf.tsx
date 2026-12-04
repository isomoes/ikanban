import { createEffect, createSignal, on, onCleanup, Show } from "solid-js"
import { Button } from "@ikanban/ui/button"
import { useLanguage } from "@/runtime/i18n/language"
import type { FileContent } from "@/runtime/server/types"
import { blobUrlFromContent } from "@/workspaces/files/artifact"
import "./artifact-pdf.css"

export function ArtifactPdf(props: { filename: string; content: FileContent }) {
  const language = useLanguage()
  const [expanded, setExpanded] = createSignal(false)
  const [url, setUrl] = createSignal<string>()
  const [failed, setFailed] = createSignal(false)
  const [position, setPosition] = createSignal<{ page: number; total: number }>()
  const [password, setPassword] = createSignal<{ submit: (value: string) => void; invalid: boolean }>()
  let dialog!: HTMLDialogElement
  let container!: HTMLDivElement
  let pages!: HTMLDivElement
  let toggle!: HTMLButtonElement

  const toggleExpanded = () => {
    if (expanded()) {
      dialog.close()
      dialog.before(preview)
    } else {
      dialog.append(preview)
      dialog.showModal()
    }
    setExpanded(!expanded())
    toggle.focus({ preventScroll: true })
  }

  createEffect(on(() => props.content, (content) => {
    const lifetime = new AbortController()
    const { signal } = lifetime
    setUrl(undefined)
    setPosition(undefined)
    setPassword(undefined)
    setFailed(false)
    container.scrollTop = 0
    container.scrollLeft = 0
    onCleanup(() => lifetime.abort())

    const load = async () => {
      const source = blobUrlFromContent(content)
      setUrl(source)
      signal.addEventListener("abort", () => URL.revokeObjectURL(source), { once: true })

      const [pdf, worker] = await Promise.all([
        import("pdfjs-dist/legacy/build/pdf.mjs"),
        import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?url"),
      ])
      // The viewer module reads the API from the global installed by the matching PDF.js build.
      const [web] = await Promise.all([
        import("pdfjs-dist/legacy/web/pdf_viewer.mjs"),
        import("pdfjs-dist/legacy/web/pdf_viewer.css"),
      ])
      if (signal.aborted) return

      pdf.GlobalWorkerOptions.workerSrc = worker.default
      const assets = `${import.meta.env.BASE_URL}assets/pdfjs/`
      const task = pdf.getDocument({
        url: source,
        cMapUrl: `${assets}cmaps/`,
        cMapPacked: true,
        iccUrl: `${assets}iccs/`,
        standardFontDataUrl: `${assets}standard_fonts/`,
        wasmUrl: `${assets}wasm/`,
        enableXfa: true,
      })
      task.onPassword = (submit: (value: string) => void, reason: number) => {
        if (!signal.aborted) setPassword({ submit, invalid: reason === pdf.PasswordResponses.INCORRECT_PASSWORD })
      }
      let releaseViewer: (() => void) | undefined
      signal.addEventListener("abort", () => {
        releaseViewer?.()
        void task.destroy().catch(() => undefined)
      }, { once: true })
      const document = await task.promise
      if (signal.aborted) return
      setPassword(undefined)

      const eventBus = new web.EventBus()
      const links = new web.PDFLinkService({ eventBus, externalLinkTarget: web.LinkTarget.BLANK })
      // PDF.js supports abortSignal at runtime; its current viewer types omit it.
      const options = {
        container,
        viewer: pages,
        eventBus,
        linkService: links,
        imageResourcesPath: `${assets}images/`,
        annotationMode: pdf.AnnotationMode.ENABLE,
        annotationEditorMode: pdf.AnnotationEditorType.DISABLE,
        removePageBorders: true,
        abortSignal: signal,
      }
      const viewer = new web.PDFViewer(options)
      links.setViewer(viewer)
      links.setDocument(document)

      let fittedWidth = 0
      const fitWidth = () => {
        const width = container.clientWidth
        if (!viewer.pagesCount || !width || width === fittedWidth) return
        fittedWidth = width
        viewer.currentScaleValue = "page-width"
      }
      eventBus.on("pagesinit", () => {
        fitWidth()
        setPosition({ page: viewer.currentPageNumber, total: document.numPages })
      }, { signal })
      eventBus.on("pagechanging", (event: { pageNumber: number }) => {
        setPosition({ page: event.pageNumber, total: document.numPages })
      }, { signal })

      const resize = new ResizeObserver(fitWidth)
      resize.observe(container)
      releaseViewer = () => {
        resize.disconnect()
        viewer.setDocument(null)
        void viewer.l10n?.destroy()
      }
      viewer.setDocument(document)
      await viewer.pagesPromise
    }

    void load().catch(() => {
      if (!signal.aborted) {
        setPassword(undefined)
        setFailed(true)
      }
    })
  }))

  const preview = (
    <div data-slot="artifact-pdf">
      <div class="flex min-h-11 shrink-0 items-center gap-2 border-b border-v2-border-border-base px-2">
        <span class="min-w-0 flex-1 truncate text-13-medium" title={props.filename}>{props.filename}</span>
        <Show when={position()}>
          {(value) => <span class="shrink-0 text-12-regular text-text-weak tabular-nums">
            {language.t("file.view.pdf.page", value())}
          </span>}
        </Show>
        <Show when={url()}>
          <a class="shrink-0 px-1 text-12-regular underline" href={url()} download={props.filename}>
            {language.t("file.view.pdf.download")}
          </a>
        </Show>
        <Button ref={toggle} variant="outline" class="shrink-0" onClick={toggleExpanded}>
          {language.t(expanded() ? "file.view.pdf.collapse" : "file.view.pdf.expand")}
        </Button>
      </div>
      <div class="relative min-h-0 flex-1 bg-v2-background-bg-layer-02">
        <div
          ref={container}
          class="absolute inset-0 overflow-auto overscroll-contain"
          tabIndex={0}
          aria-label={props.filename}
        >
          <div ref={pages} class="pdfViewer select-text" />
        </div>
        <Show when={failed()}>
          <div role="alert" class="relative px-4 py-3 text-13-regular text-text-weak">
            {language.t("file.view.pdf.error")}
          </div>
        </Show>
        <Show when={!failed() && !position() && !password()}>
          <div role="status" class="relative px-4 py-3 text-13-regular text-text-weak">
            {language.t("common.loading")}…
          </div>
        </Show>
        <Show when={password()}>
          {(request) => (
            <form class="relative flex flex-wrap items-end gap-2 p-4" onSubmit={(event) => {
              event.preventDefault()
              const value = new FormData(event.currentTarget).get("password")
              if (typeof value !== "string" || !value) return
              request().submit(value)
              setPassword(undefined)
            }}>
              <label class="flex min-w-0 flex-col gap-2 text-13-regular">
                {language.t(request().invalid ? "file.view.pdf.invalidPassword" : "file.view.pdf.password")}
                <input name="password" type="password" required class="w-full rounded border border-v2-border-border-base p-2" />
              </label>
              <Button type="submit" variant="outline">{language.t("file.view.pdf.unlock")}</Button>
            </form>
          )}
        </Show>
      </div>
    </div>
  ) as HTMLDivElement

  return (
    <div class="flex min-h-0 flex-1 flex-col">
      {preview}
      <dialog
        ref={dialog}
        data-slot="artifact-pdf-dialog"
        aria-label={props.filename}
        onCancel={(event) => {
          event.preventDefault()
          toggleExpanded()
        }}
      />
    </div>
  )
}
