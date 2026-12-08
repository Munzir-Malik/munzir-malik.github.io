// src/data/softwareProjects.js
// Real projects only — do not invent additional entries here.
import greenNtuScreenshotJpg from '../assets/images/projects/green-ntu-screenshot.jpg';
import greenNtuScreenshotWebp from '../assets/images/projects/green-ntu-screenshot.webp';

export const SOFTWARE_PROJECTS = [
  {
    id: 'green-ntu',
    featured: true,
    technologies: ['TypeScript', 'HTML', 'CSS'],
    liveUrl: 'https://munzir-malik.github.io/green-ntu/',
    repoUrl: 'https://github.com/Munzir-Malik/green-ntu',
    image: { jpg: greenNtuScreenshotJpg, webp: greenNtuScreenshotWebp },
    i18n: {
      en: {
        title: 'Green-NTU',
        description:
          'Green-NTU encourages university students to build simple eco-friendly habits and help create a cleaner, more sustainable campus.',
      },
      ar: {
        title: 'Green-NTU',
        description:
          'يشجّع تطبيق Green-NTU طلاب الجامعة على تبنّي عادات بسيطة صديقة للبيئة، للمساهمة في جامعة أنظف وأكثر استدامة.',
      },
    },
  },
];
