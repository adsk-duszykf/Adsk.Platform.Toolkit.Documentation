import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'APS SDK',
  tagline: 'Autodesk Platform Services SDK — C# · TypeScript · Python',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://adsk-duszykf.github.io',
  baseUrl: '/Adsk.Platform.Toolkit/',

  organizationName: 'adsk-duszykf',
  projectName: 'Adsk.Platform.Toolkit',

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  markdown: {
    mermaid: true,
  },

  themes: ['@docusaurus/theme-mermaid'],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    announcementBar: {
      id: 'community_sdk',
      content:
        '<strong>Community SDK</strong> — This is not the official Autodesk SDK. Official packages: <a href="https://www.npmjs.com/~aps.sdk">npm</a> · <a href="https://www.nuget.org/profiles/APS.SDK">NuGet</a> · <a href="https://pypi.org/user/APS.SDK/">PyPI</a>',
      backgroundColor: '#d97706',
      textColor: '#ffffff',
      isCloseable: true,
    },
    image: 'img/social-card.png',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'APS SDK',
      logo: {
        alt: 'APS SDK Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          type: 'docSidebar',
          sidebarId: 'guidesSidebar',
          position: 'left',
          label: 'Guides',
        },
        {
          href: 'https://www.nuget.org/profiles/adsk-duszykf',
          label: 'NuGet',
          position: 'right',
        },
        {
          href: 'https://www.npmjs.com/org/adsk-platform',
          label: 'npm',
          position: 'right',
        },
        {
          href: 'https://pypi.org/user/adsk-duszykf/',
          label: 'PyPI',
          position: 'right',
        },
        {
          href: 'https://github.com/adsk-duszykf/Adsk.Platform.Toolkit',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Getting Started',
              to: '/docs/getting-started/quick-start',
            },
            {
              label: 'Services',
              to: '/docs/services/authentication',
            },
            {
              label: 'Guides',
              to: '/docs/guides/error-handling',
            },
          ],
        },
        {
          title: 'Packages',
          items: [
            {
              label: 'NuGet (C#)',
              href: 'https://www.nuget.org/profiles/adsk-duszykf',
            },
            {
              label: 'npm (TypeScript)',
              href: 'https://www.npmjs.com/org/adsk-platform',
            },
            {
              label: 'PyPI (Python)',
              href: 'https://pypi.org/user/adsk-duszykf/',
            },
          ],
        },
        {
          title: 'Official Autodesk SDKs',
          items: [
            {
              label: 'Official npm Packages',
              href: 'https://www.npmjs.com/~aps.sdk',
            },
            {
              label: 'Official NuGet Packages',
              href: 'https://www.nuget.org/profiles/APS.SDK',
            },
            {
              label: 'Official PyPI Packages',
              href: 'https://pypi.org/user/APS.SDK/',
            },
          ],
        },
        {
          title: 'Resources',
          items: [
            {
              label: 'APS Developer Portal',
              href: 'https://aps.autodesk.com/',
            },
            {
              label: 'Kiota Documentation',
              href: 'https://learn.microsoft.com/en-us/openapi/kiota/overview',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/adsk-duszykf/Adsk.Platform.Toolkit',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} APS Community SDK. Not an official Autodesk product. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['csharp', 'bash', 'json', 'python', 'powershell'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
