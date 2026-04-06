import { Encryption } from "@/components/main/encryption";
import { Hero } from "@/components/main/hero";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";
import { SectionReveal } from "@/components/sub/section-reveal";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <SectionReveal y={30}>
          <Hero />
        </SectionReveal>
        <SectionReveal y={50} delay={0.05}>
          <Skills />
        </SectionReveal>
        <SectionReveal x={-35} y={30} delay={0.08}>
          <Encryption />
        </SectionReveal>
        <SectionReveal x={35} y={30} delay={0.1}>
          <Projects />
        </SectionReveal>
      </div>
    </main>
  );
}
