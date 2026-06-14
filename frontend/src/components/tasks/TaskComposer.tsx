import * as React from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { IconPlus } from "@tabler/icons-react"

import {
  tasksCreateMutation,
  tasksListOptions,
} from "@/api/@tanstack/react-query.gen"
import { MarkdownField } from "@/components/MarkdownField"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

/** Form to create a task: what you're doing + how long you expect it to take. */
export function TaskComposer() {
  const queryClient = useQueryClient()
  const [title, setTitle] = React.useState("")
  const [expected, setExpected] = React.useState("")
  const [description, setDescription] = React.useState("")
  const [showDesc, setShowDesc] = React.useState(false)

  const create = useMutation({
    ...tasksCreateMutation(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: tasksListOptions().queryKey })
      setTitle("")
      setExpected("")
      setDescription("")
      setShowDesc(false)
    },
  })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    create.mutate({
      body: {
        title: title.trim(),
        expected_minutes: expected ? Number(expected) : null,
        description: description.trim(),
      },
    })
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What are you working on?"
          className="flex-1"
        />
        <Input
          type="number"
          min={0}
          value={expected}
          onChange={(e) => setExpected(e.target.value)}
          placeholder="min"
          className="w-20"
        />
        <Button type="submit" disabled={!title.trim() || create.isPending}>
          <IconPlus data-icon="inline-start" />
          Add
        </Button>
      </div>
      {showDesc ? (
        <MarkdownField
          value={description}
          onChange={setDescription}
          placeholder="What's going on? Notes / context (markdown)…"
          rows={4}
        />
      ) : (
        <button
          type="button"
          className="text-muted-foreground hover:text-foreground self-start text-xs"
          onClick={() => setShowDesc(true)}
        >
          + add description
        </button>
      )}
    </form>
  )
}
