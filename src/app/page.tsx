import { GridBackground } from '@/components/GridBackground';
import { Hero } from '@/components/Hero';
import { TechStack } from '@/components/TechStack';
import { Experience } from '@/components/Experience';
import { Education } from '@/components/Education';
import { Contact } from '@/components/Contact';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Paul Christian Argao',
  url: 'https://paulargao.omnexaph.com',
  image: 'https://paulargao.omnexaph.com/images/paul-photo.jpg',
  jobTitle: 'Advanced App Engineering Associate Manager',
  worksFor: {
    '@type': 'Organization',
    name: 'Accenture',
  },
  knowsAbout: [
    'Software Architecture',
    'Full-Stack Development',
    'React',
    'Spring Boot',
    'Java Microservices',
    'Docker',
    'Kubernetes',
    'Technical Leadership',
  ],
};

export default function Home() {
  return (
    <GridBackground>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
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
