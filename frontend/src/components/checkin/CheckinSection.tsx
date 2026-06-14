import * as React from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"

import {
  checkinRetrieveOptions,
  dailyAnswersCreateMutation,
  dailyAnswersPartialUpdateMutation,
} from "@/api/@tanstack/react-query.gen"
import type { CheckinItem } from "@/api/types.gen"
import { MarkdownField } from "@/components/MarkdownField"
import { Button } from "@/components/ui/button"

function CheckinRow({
  item,
  date,
  onSaved,
}: {
  item: CheckinItem
  date: string
  onSaved: () => void
}) {
  const [answer, setAnswer] = React.useState(item.answer)

  const create = useMutation({
    ...dailyAnswersCreateMutation(),
    onSuccess: onSaved,
  })
  const update = useMutation({
    ...dailyAnswersPartialUpdateMutation(),
    onSuccess: onSaved,
  })

  const pending = create.isPending || update.isPending
  const dirty = answer !== item.answer

  const save = () => {
    if (item.answer_id) {
      update.mutate({ path: { id: item.answer_id }, body: { answer } })
    } else {
      create.mutate({ body: { question: item.question_id, date, answer } })
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium">{item.text}</span>
      <MarkdownField
        value={answer}
        onChange={setAnswer}
        rows={3}
        placeholder="Your answer…"
      />
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={save} disabled={pending || !dirty}>
          Save
        </Button>
        {!dirty && item.answer ? (
          <span className="text-muted-foreground text-xs">Saved</span>
        ) : null}
      </div>
    </div>
  )
}

/** The daily check-in: each active question with its answer for `date`. */
export function CheckinSection({ date }: { date: string }) {
  const queryClient = useQueryClient()
  const options = checkinRetrieveOptions({ query: { date } })
  const { data, isLoading } = useQuery(options)

  const onSaved = () =>
    queryClient.invalidateQueries({ queryKey: options.queryKey })

  if (isLoading) {
    return <p className="text-muted-foreground text-sm">Loading…</p>
  }
  if (!data || data.length === 0) {
    return (
      <p className="text-muted-foreground text-sm">
        No active questions yet. Add some on the Questions page.
      </p>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      {data.map((item) => (
        <CheckinRow
          key={item.question_id}
          item={item}
          date={date}
          onSaved={onSaved}
        />
      ))}
    </div>
  )
}
