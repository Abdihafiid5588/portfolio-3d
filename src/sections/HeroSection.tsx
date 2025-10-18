import HeroCard from '@/components/HeroCard'
import ScenePlaceholder from '@/components/ScenePlaceholder'

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        aria-hidden
        style={{
          background:
            'radial-gradient(circle at 10% 20%, rgba(56, 189, 248, 0.12), transparent 45%), radial-gradient(circle at 90% 5%, rgba(99, 102, 241, 0.12), transparent 55%)',
        }}
      />
      <div className="container relative z-10 flex flex-col gap-12 lg:flex-row lg:items-center">
        <div className="w-full lg:max-w-xl xl:max-w-2xl">
          <HeroCard />
        </div>
        <div className="w-full flex-1">
          <ScenePlaceholder />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
