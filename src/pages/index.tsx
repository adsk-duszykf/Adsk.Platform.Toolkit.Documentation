import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HeroBanner() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--dark', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className={clsx('hero__title', styles.heroTitle)}>
          Autodesk Platform Services SDK
        </Heading>
        <p className={clsx('hero__subtitle', styles.heroSubtitle)}>
          {siteConfig.tagline}
        </p>
        <p className={styles.communityNote}>
          Community-driven &middot; Not an official Autodesk product
        </p>
        <div className={styles.langBadges}>
          <span className="lang-badge lang-badge--csharp">C#</span>
          <span className="lang-badge lang-badge--typescript">TypeScript</span>
          <span className="lang-badge lang-badge--python">Python</span>
        </div>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/docs/getting-started/quick-start">
            Get Started
          </Link>
          <Link
            className="button button--outline button--lg"
            style={{color: 'white', borderColor: 'rgba(255,255,255,0.4)', marginLeft: '1rem'}}
            to="/docs/intro">
            Overview
          </Link>
        </div>
      </div>
    </header>
  );
}

type FeatureItem = {
  title: string;
  description: string;
  emoji: string;
  link: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Fluent API',
    emoji: '⚡',
    description:
      'Strongly typed SDKs derived from OpenAPI specifications. The API mirrors the REST endpoint structure for intuitive, discoverable usage.',
    link: '/docs/getting-started/quick-start',
  },
  {
    title: 'Helper Functions',
    emoji: '🛠️',
    description:
      'Higher-level functions that combine multiple API calls for common workflows — file upload/download, pagination, authentication token management, and more.',
    link: '/docs/intro',
  },
  {
    title: 'Resilient HTTP Client',
    emoji: '🔄',
    description:
      'Built-in retry logic, rate-limit handling, and error management. Configurable middleware pipeline for logging, custom headers, and more.',
    link: '/docs/guides/rate-limit-handling',
  },
  {
    title: 'Multi-Language',
    emoji: '🌐',
    description:
      'Available in C#, TypeScript, and Python. Generated with Microsoft Kiota for consistent, up-to-date coverage across all languages.',
    link: '/docs/getting-started/installation',
  },
];

function Feature({title, emoji, description, link}: FeatureItem) {
  return (
    <div className={clsx('col col--3')}>
      <Link to={link} className={styles.featureLink}>
        <div className="feature-card">
          <div className={styles.featureEmoji}>{emoji}</div>
          <Heading as="h3">{title}</Heading>
          <p>{description}</p>
        </div>
      </Link>
    </div>
  );
}

type ServiceItem = {
  name: string;
  status: 'Stable' | 'In Development' | 'Alpha';
  csharp: string;
  typescript: string;
  python: string;
  link: string;
};

const ServiceList: ServiceItem[] = [
  {
    name: 'Authentication',
    status: 'Stable',
    csharp: 'Adsk.Platform.Authentication',
    typescript: '@adsk-platform/authentication',
    python: '—',
    link: '/docs/services/authentication',
  },
  {
    name: 'Data Management',
    status: 'Stable',
    csharp: 'Adsk.Platform.DataManagement',
    typescript: '@adsk-platform/data-management',
    python: '—',
    link: '/docs/services/data-management',
  },
  {
    name: 'Model Derivative',
    status: 'Stable',
    csharp: 'Adsk.Platform.ModelDerivative',
    typescript: '@adsk-platform/model-derivative',
    python: '—',
    link: '/docs/services/model-derivative',
  },
  {
    name: 'ACC File Management',
    status: 'Stable',
    csharp: 'Adsk.Platform.ACC.FileManagement',
    typescript: '@adsk-platform/acc-file-management',
    python: 'adsk-platform-acc',
    link: '/docs/services/acc/file-management',
  },
  {
    name: 'ACC Data Connector',
    status: 'Stable',
    csharp: 'Adsk.Platform.ACC.DataConnector',
    typescript: '@adsk-platform/acc-data-connector',
    python: '—',
    link: '/docs/services/acc/data-connector',
  },
  {
    name: 'ACC Issues',
    status: 'Stable',
    csharp: 'Adsk.Platform.ACC.Issues',
    typescript: '—',
    python: 'adsk-platform-acc',
    link: '/docs/services/acc/issues',
  },
  {
    name: 'ACC RFIs',
    status: 'Stable',
    csharp: 'Adsk.Platform.ACC.RFIs',
    typescript: '—',
    python: '—',
    link: '/docs/services/acc/rfis',
  },
  {
    name: 'ACC Model Properties',
    status: 'Stable',
    csharp: 'Adsk.Platform.ACC.ModelProperties',
    typescript: '—',
    python: '—',
    link: '/docs/services/acc/model-properties',
  },
];

function ServiceTable() {
  return (
    <section className={styles.serviceSection}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Available Services
        </Heading>
        <p className={styles.sectionSubtitle}>
          SDKs for Autodesk Platform Services, organized by service
        </p>
        <div className={styles.tableWrapper}>
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Status</th>
                <th>C# (NuGet)</th>
                <th>TypeScript (npm)</th>
                <th>Python (PyPI)</th>
              </tr>
            </thead>
            <tbody>
              {ServiceList.map((svc) => (
                <tr key={svc.name}>
                  <td>
                    <Link to={svc.link}><strong>{svc.name}</strong></Link>
                  </td>
                  <td>
                    <span className={clsx('badge', {
                      'badge--stable': svc.status === 'Stable',
                      'badge--dev': svc.status === 'In Development',
                      'badge--alpha': svc.status === 'Alpha',
                    })}>
                      {svc.status}
                    </span>
                  </td>
                  <td><code>{svc.csharp}</code></td>
                  <td><code>{svc.typescript}</code></td>
                  <td><code>{svc.python}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title="Home"
      description="Autodesk Platform Services SDK for C#, TypeScript, and Python. Strongly typed Fluent APIs with helper functions.">
      <HeroBanner />
      <main>
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              {FeatureList.map((props, idx) => (
                <Feature key={idx} {...props} />
              ))}
            </div>
          </div>
        </section>
        <ServiceTable />
      </main>
    </Layout>
  );
}
