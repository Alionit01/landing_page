export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <a href="#hero" className="flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-accent" />
          <span className="text-sm font-medium tracking-tight">RouteGuard</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#how" className="transition-colors hover:text-foreground">Flow</a>
          <a href="#features" className="transition-colors hover:text-foreground">Benefits</a>
          <a href="#usecases" className="transition-colors hover:text-foreground">Teams</a>
          <a href="#pricing" className="transition-colors hover:text-foreground">Plans</a>
        </nav>
        <a href="#pricing" className="btn-primary inline-flex items-center rounded-md px-3.5 py-1.5 text-sm font-medium">
          Get started
        </a>
      </div>
    </header>
  );
}
