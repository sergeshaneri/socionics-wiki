// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import remarkWikiLink from 'remark-wiki-link';
import { readFileSync } from 'node:fs';
import { buildPermalinkMap, normalizeSlug } from './src/lib/wiki-links.mjs';
import { withRedirectBase } from './src/lib/redirects.mjs';
import { buildTheoryNavigation, asSidebarGroups, asSidebarLinks } from './src/lib/theory-navigation.mjs';
const theoryNav = buildTheoryNavigation();

const base = '/';
const permalinkMap = buildPermalinkMap(base);

// Редиректы со старых путей (articles/, новое/) на новые. См. migration-redirects.json
const migrationRedirects = JSON.parse(
	readFileSync(new URL('./migration-redirects.json', import.meta.url), 'utf8'),
);

// https://astro.build/config
export default defineConfig({
	site: 'https://fractalsocionics.ru',
	base,
	output: 'static',
	redirects: withRedirectBase(migrationRedirects, base.replace(/\/$/, '')),
	markdown: {
		remarkPlugins: [
			remarkMath,
			[
				remarkWikiLink,
				{
					aliasDivider: '|',
					wikiLinkClassName: 'internal-link',
					newClassName: 'is-broken',
					permalinks: [...permalinkMap.keys()],
					pageResolver: (name) => [normalizeSlug(name)],
					hrefTemplate: (permalink) =>
						permalinkMap.get(permalink) ?? `${base}${permalink}/`,
				},
			],
		],
		rehypePlugins: [rehypeKatex],
	},
	integrations: [
		sitemap(),
		starlight({
			title: 'Фрактальная Соционика',
			description: 'Wiki about socionics',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/sergeshaneri/socionics-wiki' }],
			lastUpdated: true,
			routeMiddleware: './src/starlightRouteData.ts',
			locales: {
				root: {
					label: 'Русский',
					lang: 'ru',
				},
			},
			components: {
				Head: './src/components/Head.astro',
				MarkdownContent: './src/components/MarkdownContent.astro',
				PageTitle: './src/components/PageTitle.astro',
				PageSidebar: './src/components/PageSidebar.astro',
				SocialIcons: './src/components/SiteSocialIcons.astro',
				Footer: './src/components/Footer.astro',
			},
			customCss: ['./src/styles/fonts.css', './src/styles/katex.css', './src/styles/custom.css'],
			sidebar: [
				{ label: 'О Вики', slug: 'index' },
				{ label: 'Приложения', slug: 'applications' },
				{ label: 'Услуги', slug: 'services' },
				{ label: 'Отзывы', link: '/reviews/' },
				{ label: 'Контакты', slug: 'contact' },
				{ label: 'Поблагодарить', slug: 'thanks' },
				{
					label: 'Для начинающих',
					collapsed: true,
					autogenerate: { directory: 'beginners' },
				},
                {
                    label: 'Типы', collapsed: true, items: [
                        { label: 'Все типы', slug: 'categories/tipy' },
                        { label: 'Описания типов', collapsed: true, autogenerate: { directory: 'types' } },
                    ],
                },
                {
                    label: 'Теория', collapsed: true, items: [
                        { label: 'Обзор теории', slug: 'theory' },
                        { label: 'Метасоционика', collapsed: true, items: [
                            { label: 'Обзор метасоционики', slug: 'theory/meta' },
                            ...asSidebarGroups(theoryNav.meta),
                        ]},
                        { label: 'Формальная соционика', collapsed: true, items: [
                            { label: 'Обзор формальной соционики', slug: 'theory/formal' },
                            ...asSidebarGroups(theoryNav.formal),
                        ]},
                        { label: 'Семантическая соционика', collapsed: true, items: [
                            { label: 'Обзор семантической соционики', slug: 'theory/semantic' },
                            { label: 'Информационные аспекты', collapsed: true, autogenerate: { directory: 'information-elements' } },
                            { label: 'Функции и модели', collapsed: true, items: [
                                { label: 'Все функции и модели', slug: 'functions' },
                                ...asSidebarLinks(theoryNav.fnSemantic),
                            ]},
                            { label: 'Интертипные отношения', collapsed: true, items: [
                                { label: 'Все отношения', slug: 'relations' },
                                ...asSidebarLinks(theoryNav.relSemantic),
                            ]},
                            { label: 'Описания типов', slug: 'categories/tipy' },
                            { label: 'Другие семантические материалы', collapsed: true, items: asSidebarLinks(theoryNav.semanticOther) },
                        ]},
                    ],
                },
                {
                    label: 'Прикладная соционика', collapsed: true, items: [
                        { label: 'Обзор прикладной соционики', slug: 'applied' },
                        { label: 'Практические материалы', collapsed: true, items: asSidebarLinks(theoryNav.appliedCore) },
                        { label: 'Связанные материалы', collapsed: true, items: asSidebarLinks(theoryNav.extraApplied) },
                    ],
                },
				{
					label: 'English',
					collapsed: true,
					autogenerate: { directory: 'english' },
				},
				{
					label: 'Видео',
					collapsed: true,
					autogenerate: { directory: 'video' },
				},
				{
					label: 'Аудио',
					collapsed: true,
					autogenerate: { directory: 'audio' },
				},
				{
					label: 'Книги Чурюмова',
					collapsed: true,
					items: [
						{ label: 'О книгах', slug: 'books' },
						{
							label: 'БЛИН — Том 1',
							collapsed: true,
							autogenerate: { directory: 'books/blin-1' },
						},
						{
							label: 'БЛИН — Том 2',
							collapsed: true,
							autogenerate: { directory: 'books/blin-2' },
						},
						{
							label: 'Улыбка',
							collapsed: true,
							autogenerate: { directory: 'books/ulybka' },
						},
					],
				},
			],
		}),
	],
});
