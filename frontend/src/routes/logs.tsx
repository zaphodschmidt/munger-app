import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'

import { logsListOptions } from '@/api/@tanstack/react-query.gen'
import { LogComposer } from '@/components/logs/LogComposer'
import { LogItem } from '@/components/logs/LogItem'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const Route = createFileRoute('/logs')({
  component: LogsPage,
})

function LogsPage() {
  const { data: logs, isLoading } = useQuery(logsListOptions())

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-semibold">Logs</h1>

      <Card>
        <CardHeader>
          <CardTitle>New log</CardTitle>
        </CardHeader>
        <CardContent>
          <LogComposer />
        </CardContent>
      </Card>

      <div className="flex flex-col gap-3">
        {isLoading ? (
          <p className="text-muted-foreground text-sm">Loading…</p>
        ) : (logs ?? []).length === 0 ? (
          <p className="text-muted-foreground text-sm">No logs yet.</p>
        ) : (
          (logs ?? []).map((l) => <LogItem key={l.id} log={l} />)
        )}
      </div>
    </div>
  )
}
