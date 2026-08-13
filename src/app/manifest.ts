import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Paul Christian Argao | Software Engineering Portfolio',
    short_name: 'Paul Argao',
    description:
      'Portfolio of Paul Christian Argao, software engineering manager and enterprise application developer.',
    start_url: '/',
    display: 'standalone',
    background_color: '#080d14',
    theme_color: '#00f0ff',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
