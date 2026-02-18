import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/quick-start',
        'getting-started/installation',
        'getting-started/authentication',
      ],
    },
    {
      type: 'category',
      label: 'Core Services',
      collapsed: false,
      items: [
        'services/authentication',
        'services/data-management',
        'services/model-derivative',
      ],
    },
    {
      type: 'category',
      label: 'ACC Services',
      collapsed: false,
      items: [
        'services/acc/file-management',
        'services/acc/data-connector',
        'services/acc/model-properties',
        'services/acc/rfis',
        'services/acc/issues',
        'services/acc/account-admin',
        'services/acc/cost-management',
      ],
    },
  ],
  guidesSidebar: [
    {
      type: 'category',
      label: 'How-To Guides',
      collapsed: false,
      items: [
        'guides/error-handling',
        'guides/rate-limit-handling',
        'guides/query-parameters',
        'guides/logging',
        'guides/custom-httpclient',
        'guides/http-response',
      ],
    },
  ],
};

export default sidebars;
