// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  site: 'https://corestrap.app',

  integrations: [
		starlight({
			title: 'Corestrap',
			favicon: '/favicon.ico',
			disable404Route: true,
			logo: {
				light: './src/assets/img/wordmark-light.png',
				dark: './src/assets/img/wordmark-dark.png',
				replacesTitle: true
			},
			head: [
				// {
				// 	tag: 'script',
				// 	attrs: {
				// 		async: true,
				// 		src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1646308239542585',
				// 		crossorigin: 'anonymous'
				// 	}
				// }
			],
			customCss: ['./src/styles/starlight-custom.css'],
			components: {
        		Footer: './src/components/starlight/Footer.astro',
      		},
			social: [
				{ icon: 'discord', label: 'Discord', href: '/discord' },
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/selvoxel/corestrap' },
			],
			editLink: {
				baseUrl: 'https://github.com/selvoxel/corestrap.app/edit/main/',
			},
			sidebar: [
				{ label: 'Welcome', link: 'wiki/' },
				{ label: 'What is Corestrap?', link: 'wiki/about' },
				{ label: 'Frequently asked questions', link: 'wiki/faq' },
				{
					label: 'Features',
					// autogenerate: { directory: 'wiki/features' },
					items: [
						{ slug: 'wiki/features/modding' },
						{ slug: 'wiki/features/engine-settings' },
						{ slug: 'wiki/features/activity-tracking' },
						{ slug: 'wiki/features/discord-rich-presence' },
						{ slug: 'wiki/features/server-location-hints' },
						{ slug: 'wiki/features/game-history' },
						{ slug: 'wiki/features/dont-exit-to-desktop-app' }
					]
				},
				{
					label: 'Info',
					items: [
						{ slug: 'wiki/info/privacy-policy' },
						{ slug: 'wiki/info/corestrap-and-bans' },
						{ slug: 'wiki/info/translations' },
						{ slug: 'wiki/info/using-roblox-icons-for-shortcuts' },
					]
				},
				{
					label: 'Help',
					items: [
						{ slug: 'wiki/help/corestrap-isnt-working' },
						{ slug: 'wiki/help/roblox-crashes-or-does-not-launch' },
						{ slug: 'wiki/help/discord-rich-presence-not-working' },
						// { slug: 'wiki/help/corestrap-cannot-download-roblox' },
						{ slug: 'wiki/help/change-where-corestrap-is-installed' },
						{ slug: 'wiki/help/uninstalling-corestrap' },
					]
				},
				{
					label: 'Developers',
					items: [
						{ slug: 'wiki/developers/bloxstraprpc' },
						{ slug: 'wiki/developers/building-from-source' },
					]
				},
				{
					label: 'Download',
					link: '/'
				}
			],
		}),
	],
});
