import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

const navLinkClass =
  'rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground [&.active]:bg-primary [&.active]:text-primary-foreground'

const RootLayout = () => (
  <div className="bg-background text-foreground min-h-screen">
    <header className="border-b">
      <nav className="mx-auto flex max-w-3xl items-center gap-1 p-3">
        <span className="mr-2 font-semibold">Munger</span>
        <Link to="/" activeOptions={{ exact: true }} className={navLinkClass}>
          Today
        </Link>
        <Link to="/tasks" className={navLinkClass}>
          Tasks
        </Link>
        <Link to="/logs" className={navLinkClass}>
          Logs
        </Link>
        <Link to="/ideas" className={navLinkClass}>
          Ideas
        </Link>
        <Link to="/questions" className={navLinkClass}>
          Questions
        </Link>
      </nav>
    </header>
    <main className="mx-auto max-w-3xl p-4">
      <Outlet />
    </main>
    <TanStackRouterDevtools />
  </div>
)

export const Route = createRootRoute({ component: RootLayout })
