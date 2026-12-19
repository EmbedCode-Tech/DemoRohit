// Replace this demo content with the portfolio owner's real information.
export const profile = {
  name: 'Manisha Patil', // CHANGE NAME HERE
  role: 'Frontend Developer & Creative Designer',
  tagline: 'I build thoughtful digital experiences with a little bit of magic.',
  email: 'hello@example.com',
  location: 'Based anywhere · Available worldwide',
  bio: "I'm a curious developer and designer who loves turning ideas into polished, playful digital experiences. I care about the details, the feeling of an interface, and the people who use it.",
  portrait: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85', // REPLACE PROFILE IMAGE
  socials: {
    linkedin: 'https://linkedin.com/',
    github: 'https://github.com/',
    instagram: 'https://instagram.com/'
  }
}

export const skills = ['React', 'JavaScript', 'HTML', 'CSS', 'Three.js', 'GSAP', 'Figma', 'Responsive UI']

export const experience = [
  { role: 'Frontend Developer', company: 'Studio North', dates: '2024 — Present', description: 'Building accessible, responsive web experiences and reusable interface systems for growing digital products.' },
  { role: 'Web Design Intern', company: 'Pixel & Co.', dates: '2023 — 2024', description: 'Collaborated with designers and developers to bring landing pages, prototypes and brand concepts to life.' },
  { role: 'Creative Developer', company: 'Independent', dates: '2022 — 2023', description: 'Created small websites and experiments while exploring motion, interaction and visual storytelling.' }
]

export const projects = [
  { number: '01', title: 'Aura — Digital Studio', type: 'Brand experience', tech: 'React · GSAP · CSS', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85', live: 'https://example.com', github: 'https://github.com/' },
  { number: '02', title: 'Forma — E-commerce', type: 'Online store', tech: 'React · JavaScript · API', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85', live: 'https://example.com', github: 'https://github.com/' },
  { number: '03', title: 'Bloom — Wellness App', type: 'Product UI', tech: 'Figma · React · CSS', image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85', live: 'https://example.com', github: 'https://github.com/' },
  { number: '04', title: 'Monogram — Portfolio', type: 'Personal website', tech: 'Three.js · GSAP · Vite', image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1000&q=85', live: 'https://example.com', github: 'https://github.com/' }
]
// A local, embedded fallback prevents broken images when remote photos are unavailable.
export const imageFallback = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#211b30"/><stop offset="1" stop-color="#101014"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><circle cx="400" cy="260" r="75" fill="none" stroke="#b6a0ff" stroke-width="3" opacity=".6"/><path d="M250 440 Q250 350 400 350 Q550 350 550 440" fill="none" stroke="#b6a0ff" stroke-width="3" opacity=".6"/></svg>'
)

export function handleImageError(event) {
  if (event.currentTarget.getAttribute('src') !== imageFallback) {
    event.currentTarget.src = imageFallback
  }
}
