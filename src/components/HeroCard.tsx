import { siteConfig } from '@/config/site'

const HeroCard = () => {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card/80 p-8 shadow-card backdrop-blur-sm transition-shadow duration-500 hover:shadow-glow sm:p-10">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-accent/20 via-transparent to-accentSecondary/20 opacity-60 transition-opacity duration-500 group-hover:opacity-90"
        aria-hidden
      />
      <div className="relative z-10 flex flex-col gap-8">
        <header className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            {siteConfig.role}
          </span>
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-card-foreground sm:text-5xl lg:text-6xl">
              Hey, I'm {siteConfig.name}
            </h1>
            <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
              {siteConfig.tagline}
            </p>
          </div>
        </header>

        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/80 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.65)]" />
            {siteConfig.availability}
          </span>
          <span className="hidden h-4 w-px bg-border/70 sm:block" aria-hidden />
          <span>{siteConfig.location}</span>
        </div>

        <div className="flex flex-wrap gap-3">
          {siteConfig.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border/50 bg-background/60 px-4 py-2 text-sm font-medium text-card-foreground transition duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 blur-[2px]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{social.platform}</span>
              <span className="text-muted-foreground">{social.handle}</span>
            </a>
          ))}
        </div>

        <section className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-border/60 bg-background/60 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Spotlight Projects
            </h2>
            <ul className="mt-4 space-y-4">
              {siteConfig.spotlightProjects.slice(0, 3).map((project) => (
                <li key={project.name} className="space-y-1">
                  <p className="text-base font-medium text-card-foreground">{project.name}</p>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                  <p className="text-xs font-mono uppercase tracking-[0.25em] text-accent/80">
                    {project.tech.join(' · ')}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border/60 bg-background/60 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Core Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {siteConfig.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-full border border-border/50 bg-card/50 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground transition duration-300 hover:border-accent/60 hover:text-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </article>
  )
}

export default HeroCard
