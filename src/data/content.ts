import lash from '../assets/preview/lash-designer.webp'
import dolce from '../assets/preview/dolceFemme.webp'
import eloyze from '../assets/preview/eloyze.png'
import portacu from '../assets/preview/portacu.webp'
import orlandofamily from '../assets/preview/orlandofamily.png'
import paulo from '../assets/preview/paulo.png'
import danielle from '../assets/preview/danielle.png'
import sari from '../assets/preview/sarilash.webp'
// Prints de feedback (crie a pasta src/assets/feedback e coloque os arquivos lá)
import SophiaFeedback from '../assets/Feedback/Sophia.png'
import eloyzeFeedback from '../assets/Feedback/Eloyze.png'
import MarcosFeedback from '../assets/Feedback/Marcos.png'
import camilaadv from '../assets/preview/camilaadv.webp'
import sarilash from '../assets/Feedback/sari.png'
export interface Skill {
  name: string
  level: string
  iconKey: 'react' | 'typescript' | 'javascript' | 'html5' | 'css3' | 'git' | 'github' | 'vite'
}

export interface Feedback {
  images: string[]
  clientName: string
  business: string
}

export interface Project {
  tag: string
  title: string
  description: string
  tech: string[]
  demoUrl: string
  previewImage: string
  feedback?: Feedback
}

export interface Service {
  index: string
  name: string
  description: string
}

export interface Pillar {
  title: string
  description: string
  iconKey: 'code' | 'performance' | 'responsive' | 'ux'
}

export const skills: Skill[] = [
  { name: 'React', level: 'UI LIBRARY', iconKey: 'react' },
  { name: 'TypeScript', level: 'LANGUAGE', iconKey: 'typescript' },
  { name: 'JavaScript', level: 'LANGUAGE', iconKey: 'javascript' },
  { name: 'HTML5', level: 'MARKUP', iconKey: 'html5' },
  { name: 'CSS3', level: 'STYLING', iconKey: 'css3' },
  { name: 'Git', level: 'VERSION CONTROL', iconKey: 'git' },
  { name: 'GitHub', level: 'COLLABORATION', iconKey: 'github' },
  { name: 'Vite', level: 'BUILD TOOL', iconKey: 'vite' },
]

export const pillars: Pillar[] = [
  {
    title: 'Clean Code',
    description: 'Readable, maintainable architecture built to scale with your product.',
    iconKey: 'code',
  },
  {
    title: 'Performance',
    description: 'Lean bundles, optimized renders, and fast load times by default.',
    iconKey: 'performance',
  },
  {
    title: 'Responsive Design',
    description: 'Pixel-considered layouts that adapt beautifully to every screen.',
    iconKey: 'responsive',
  },
  {
    title: 'User Experience',
    description: 'Interactions designed around how people actually behave.',
    iconKey: 'ux',
  },
]

export const projects: Project[] = [
  {
    tag: 'Landing Page',
    title: 'Lash Designer Studio',
    description:
      'A booking-focused page for a lash design studio, featuring real service pricing and a clean, feminine visual identity.',
    tech: ['React', 'TypeScript', 'CSS Modules'],
    demoUrl: 'https://sophialash.vercel.app/',
    previewImage: lash,
    feedback: {
      images: [SophiaFeedback],
      clientName: 'Sophia Ellen',
      business: 'Lash Designer',
    },
  },
  {
    tag: 'Landing Page',
    title: 'Super Port Acu',
    description:
      'Premium domain available for sale. Secure a memorable, valuable domain name to strengthen your brand, attract more visitors, and build a trusted online presence.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'https://superportacu.com.br/',
    previewImage: portacu,
    feedback: {
      images: [MarcosFeedback],
      clientName: 'Marcos Pessanha',
      business: 'Buy domain',
    },
  },
  {
    tag: 'Landing Page',
    title: 'Eloyze Braids',
    description:
      'Modern landing page for a hair braider, designed to showcase braiding styles, highlight services, strengthen online presence, and attract new clients through an elegant, responsive design.',
    tech: ['React', 'TypeScript', 'Tailwind'],
    demoUrl: 'https://eloyzebraids.vercel.app/',
    previewImage: eloyze,
    feedback: {
      images: [eloyzeFeedback],
      clientName: 'Ester Eloyze',
      business: 'Trancista',
    },
  },
  {
    tag: 'Sistema web',
    title: 'Danielle nail designer',
    description:
      'Professional nail services focused on beauty, elegance, and care, delivering flawless results with attention to every detail.',
    tech: ['React', 'TypeScript', 'Vite', 'PostgreSQL', 'Supabase'],
    demoUrl: 'https://danielle-nail.vercel.app/',
    previewImage: danielle,
  },
  {
    tag: 'Landing Page',
    title: 'Paulo personal',
    description:
      'Personal training focused on your goals, with personalized workouts and dedicated guidance to help you achieve your best results.',
    tech: ['React', 'TypeScript', 'CSS module'],
    demoUrl: 'https://personalpaulo.vercel.app/',
    previewImage: paulo,
  },
  {
    tag: 'Landing page',
    title: 'Camila Soares Advogada',
    description:
      'An elegant, conversion-focused landing page for a law firm, with refined animations and a sophisticated navy and gold palette.',
    tech: ['React', 'TypeScript', 'Framer Motion'],
    demoUrl: 'https://camilaadv.vercel.app/',
    previewImage: camilaadv,
  },
  {
    tag: 'Landing Page',
    title: 'Sari Beauty',
    description:
      'Elegant landing page for a lash designer, designed to showcase eyelash extension styles, highlight services and pricing, and attract new clients through a sophisticated, feminine, and responsive design.',
    tech: ['React', 'TypeScript', 'CSS module'],
    demoUrl: 'https://sarilash.vercel.app/',
    previewImage: sari,
    feedback: {
      images: [sarilash],
      clientName: 'Sariele Duarte',
      business: 'Lash Designer',
    },
  },
  {
    tag: 'Web Application',
    title: 'Dolce Femme',
    description:
      'At Dolce Femme, we believe beauty starts with confidence. Our personalized aesthetic treatments are designed to enhance your natural features with care, elegance, and modern techniques.',
    tech: ['React', 'TypeScript', 'Css3'],
    demoUrl: 'https://dolcefemme.vercel.app/',
    previewImage: dolce,
  },
]

export const services: Service[] = [
  { index: '01', name: 'Landing Pages', description: 'High-converting pages designed to turn visitors into clients.' },
  { index: '02', name: 'Responsive Websites', description: 'Sites that look and feel native on any device, every time.' },
  { index: '03', name: 'Front-end Development', description: 'React/TypeScript builds from design files to production code.' },
  { index: '04', name: 'UI Implementation', description: 'Faithful, pixel-considered translation of Figma into real UI.' },
  { index: '05', name: 'Performance Optimization', description: 'Faster load times, leaner bundles, higher Lighthouse scores.' },
]