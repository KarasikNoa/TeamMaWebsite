// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  integrations: [
    starlight({
      title: 'Team MA 5951',
      customCss: ['./src/styles/custom.css'],
	  tableOfContents: false,
      social: [
        { icon: 'instagram', label: 'Instagram', href: 'https://instagram.com/' },
        { icon: 'youtube', label: 'YouTube', href: 'https://youtube.com/' },
      ],
      sidebar: [
        { label: 'Home', link: '/' },
        { label: 'About Us', link: '/about' },
        { label: 'Our Robots', link: '/robots' },
        { label: 'Outreach', link: '/outreach' },
        { label: 'Achievements', link: '/achievements' },
        { label: 'Sponsors & Contact', link: '/sponsors' },
      ],
    }),
  ],
});