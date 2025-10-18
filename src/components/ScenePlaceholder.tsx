const ScenePlaceholder = () => {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-xl">
      <div
        className="absolute inset-0 animate-[pulse_4s_ease-in-out_infinite] rounded-[40%] bg-gradient-to-br from-accent/20 via-transparent to-accentSecondary/40 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -inset-6 rounded-[40%] border border-accent/40 opacity-40"
        aria-hidden
      />
      <div
        className="absolute inset-0 animate-[spin_20s_linear_infinite] rounded-[40%] border border-accentSecondary/20"
        aria-hidden
      />
      <div
        className="absolute inset-12 animate-[spin_12s_linear_infinite_reverse] rounded-[40%] border border-accent/20"
        aria-hidden
      />
      <div className="relative flex h-full items-center justify-center rounded-[40%] border border-border/60 bg-card/60 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            3D canvas
          </span>
          <p className="max-w-xs text-sm text-muted-foreground">
            A real-time 3D experience lands here soon. For now, imagine holographic interfaces
            orbiting in zero gravity.
          </p>
        </div>
      </div>
    </div>
  )
}

export default ScenePlaceholder
