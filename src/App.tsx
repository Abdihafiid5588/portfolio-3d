import { siteConfig } from '@/config/site'
import HeroSection from '@/sections/HeroSection'

const App = () => {
  const currentYear = new Date().getFullYear()

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-70"
        aria-hidden
        style={{
          background:
            'radial-gradient(circle at 15% 30%, rgba(56, 189, 248, 0.18), transparent 50%), radial-gradient(circle at 85% 10%, rgba(99, 102, 241, 0.12), transparent 55%)',
        }}
      />

      <header className="container relative z-20 flex items-center justify-between py-8">
        <div className="inline-flex items-center gap-3">
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full border border-border/60 bg-card/60 text-lg font-semibold tracking-tight text-accent">
            {siteConfig.name.charAt(0)}
          </span>
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-muted-foreground">
              {siteConfig.role}
            </p>
            <p className="text-base font-medium text-card-foreground">{siteConfig.name}</p>
          </div>
        </div>
        <nav className="hidden items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-muted-foreground sm:flex">
          <span className="rounded-full border border-border/60 bg-background/80 px-4 py-2">
            Futuristic Portfolio Alpha
          </span>
          <span className="rounded-full border border-border/60 bg-background/80 px-4 py-2">
            3D Playground Incoming
          </span>
        </nav>
      </header>

      <main className="flex-1">
        <HeroSection />
      </main>

      <footer className="border-t border-border/60 bg-background/60 py-10 backdrop-blur">
        <div className="container text-center text-xs uppercase tracking-[0.35em] text-muted-foreground">
          © {currentYear} {siteConfig.name}. Crafted with TypeScript, React, and spatial
          imagination.
        </div>
      </footer>
    </div>
  )
}

export default App
