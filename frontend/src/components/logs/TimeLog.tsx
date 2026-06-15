import * as React from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { IconTrash } from "@tabler/icons-react"

import {
  logsCreateMutation,
  logsDestroyMutation,
  logsListOptions,
  logsPartialUpdateMutation,
} from "@/api/@tanstack/react-query.gen"
import type { Log } from "@/api/types.gen"
import { Textarea } from "@/components/ui/textarea"
import {
  dateTimeOnDayISO,
  formatTime,
  localDayOf,
  todayISO,
} from "@/lib/format"

function invalidateLogs(queryClient: ReturnType<typeof useQueryClient>) {
  queryClient.invalidateQueries({ queryKey: logsListOptions().queryKey })
}

/** Quick single-entry box: type what you're doing, press Enter, time auto-logs. */
export function TimeLogInput({ day }: { day?: string }) {
  const queryClient = useQueryClient()
  const [draft, setDraft] = React.useState("")

  const create = useMutation({
    ...logsCreateMutation(),
    onSuccess: () => {
      invalidateLogs(queryClient)
      setDraft("")
    },
  })

  const submit = () => {
    const text = draft.trim()
    if (!text) return
    const backfill = day && day !== todayISO()
    create.mutate({
      body: {
        body: text,
        ...(backfill ? { created_at: dateTimeOnDayISO(day) } : {}),
      },
    })
  }

  return (
    <Textarea
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault()
          submit()
        }
      }}
      placeholder="What are you doing right now?  ·  Enter logs it with the current time, Shift+Enter for a new line"
      rows={2}
    />
  )
}

function TimeLogRow({ log }: { log: Log }) {
  const queryClient = useQueryClient()
  const [editing, setEditing] = React.useState(false)
  const [text, setText] = React.useState(log.body)

  const update = useMutation({
    ...logsPartialUpdateMutation(),
    onSuccess: () => invalidateLogs(queryClient),
  })
  const destroy = useMutation({
    ...logsDestroyMutation(),
    onSuccess: () => invalidateLogs(queryClient),
  })

  const save = () => {
    const body = text.trim()
    if (body && body !== log.body) {
      update.mutate({ path: { id: log.id }, body: { body } })
    }
    setEditing(false)
  }

  return (
    <tr className="border-border/60 border-b align-top last:border-0">
      <td className="text-muted-foreground px-3 py-2 align-top tabular-nums whitespace-nowrap">
        {formatTime(log.created_at)}
      </td>
      <td className="px-3 py-2">
        {editing ? (
          <Textarea
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={save}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                save()
              }
              if (e.key === "Escape") setEditing(false)
            }}
            rows={2}
          />
        ) : (
          <span
            className="block cursor-text whitespace-pre-wrap"
            onClick={() => {
              setText(log.body)
              setEditing(true)
            }}
          >
            {log.body}
          </span>
        )}
      </td>
      <td className="px-2 py-2 align-top">
        <button
          type="button"
          aria-label="Delete entry"
          className="text-muted-foreground hover:text-destructive opacity-0 transition-opacity group-hover/log:opacity-100"
          onClick={() => destroy.mutate({ path: { id: log.id } })}
        >
          <IconTrash className="size-4" />
        </button>
      </td>
    </tr>
  )
}

/** A `time | Activity` table for the given (already-ordered) log entries. */
export function TimeLogTable({ logs }: { logs: Log[] }) {
  if (logs.length === 0) {
    return <p className="text-muted-foreground text-sm">No entries yet.</p>
  }
  return (
    <div className="group/log overflow-hidden rounded-xl border">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-muted-foreground border-border/60 border-b text-left">
            <th className="w-16 px-3 py-2 font-medium">time</th>
            <th className="px-3 py-2 font-medium">Activity</th>
            <th className="w-8" />
          </tr>
        </thead>
        <tbody>
          {logs.map((log) => (
            <TimeLogRow key={log.id} log={log} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Quick-add box + a table of one day's entries (oldest first), like an Obsidian time log. */
export function TimeLog({ day }: { day?: string }) {
  const { data: logs } = useQuery(logsListOptions())
  const rows = (logs ?? []).filter((l) =>
    day ? localDayOf(l.created_at) === day : true
  )
  const ordered = [...rows].reverse() // API is newest-first; show chronological

  return (
    <div className="flex flex-col gap-3">
      <TimeLogInput day={day} />
      <TimeLogTable logs={ordered} />
    </div>
  )
}
