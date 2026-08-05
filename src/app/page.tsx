import { GridBackground } from '@/components/GridBackground';
import { Hero } from '@/components/Hero';
import { TechStack } from '@/components/TechStack';
import { Experience } from '@/components/Experience';
import { Education } from '@/components/Education';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <GridBackground>
      <main className="w-full">
        <Hero />
        <TechStack />
        <Experience />
        <Education />
        <Contact />
      </main>
    </GridBackground>
  );
}
