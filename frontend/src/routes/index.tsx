import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import type { ReactNode } from 'react'

import { tasksListOptions } from '@/api/@tanstack/react-query.gen'
import { CheckinSection } from '@/components/checkin/CheckinSection'
import { TimeLog } from '@/components/logs/TimeLog'
import { TaskComposer } from '@/components/tasks/TaskComposer'
import { TaskRow } from '@/components/tasks/TaskRow'
import { formatDayHeading, localDayOf, todayISO } from '@/lib/format'

export const Route = createFileRoute('/')({
  component: Today,
})

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}

function Today() {
  const date = todayISO()
  const { data: tasks } = useQuery(tasksListOptions())
  const todos = (tasks ?? []).filter((t) => t.status !== 'done')
  const doneToday = (tasks ?? []).filter(
    (t) => t.status === 'done' && t.completed_at && localDayOf(t.completed_at) === date
  )

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-semibold">Today</h1>
        <p className="text-muted-foreground text-sm">{formatDayHeading(date)}</p>
      </div>

      <Section title="Time Log">
        <TimeLog day={date} />
      </Section>

      <Section title="Todos">
        <TaskComposer />
        <div className="flex flex-col">
          {todos.length === 0 && doneToday.length === 0 ? (
            <p className="text-muted-foreground text-sm">Nothing yet.</p>
          ) : (
            <>
              {todos.map((t) => (
                <TaskRow key={t.id} task={t} />
              ))}
              {doneToday.map((t) => (
                <TaskRow key={t.id} task={t} />
              ))}
            </>
          )}
        </div>
      </Section>

      <Section title="Reflections">
        <CheckinSection date={date} />
      </Section>
    </div>
  )
}
