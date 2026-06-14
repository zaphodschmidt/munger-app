import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'

import { tasksListOptions } from '@/api/@tanstack/react-query.gen'
import { CheckinSection } from '@/components/checkin/CheckinSection'
import { LogComposer } from '@/components/logs/LogComposer'
import { TaskComposer } from '@/components/tasks/TaskComposer'
import { TaskItem } from '@/components/tasks/TaskItem'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { todayISO } from '@/lib/format'

export const Route = createFileRoute('/')({
  component: Today,
})

function Today() {
  const date = todayISO()
  const { data: tasks } = useQuery(tasksListOptions())
  const active = (tasks ?? []).filter((t) => t.status !== 'done')

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Today</h1>
        <p className="text-muted-foreground text-sm">
          {new Date(date + 'T00:00:00').toLocaleDateString(undefined, {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>What are you doing?</CardTitle>
          <CardDescription>
            Add what you're working on and the time you expect to spend.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <TaskComposer />
          <div className="flex flex-col gap-2">
            {active.length === 0 ? (
              <p className="text-muted-foreground text-sm">No active tasks.</p>
            ) : (
              active.map((t) => <TaskItem key={t.id} task={t} />)
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Daily check-in</CardTitle>
          <CardDescription>
            Reflect on the day so Claude has context to review later.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CheckinSection date={date} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quick log</CardTitle>
          <CardDescription>
            Jot down what's going on. Full history lives on the Logs page.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LogComposer />
        </CardContent>
      </Card>
    </div>
  )
}
