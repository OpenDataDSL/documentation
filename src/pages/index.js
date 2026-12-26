import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {
  faCompass, faDesktop, faPuzzlePiece, faRobot, faLayerGroup, faCode,
  faDatabase, faShieldAlt, faBook, faGraduationCap, faArrowRight,
  faSlidersH, faChartLine, faPlug, faBrain,
} from '@fortawesome/free-solid-svg-icons';
import CookieConsent from 'react-cookie-consent';
import styles from './index.module.css';

// The ideas the platform is built on. Keep these in step with the sales deck.
const PRINCIPLES = [
  {
    icon: faSlidersH,
    title: 'You decide what is built',
    text: 'A platform, not a product. The language, APIs and extensions we use to build OpenDataDSL are yours too, so new functionality, data sources and regulatory changes run on your timetable, not a vendor roadmap.',
  },
  {
    icon: faChartLine,
    title: 'Built for energy and commodities',
    text: 'Contracts, expiries, trading calendars and tenors are native concepts, so building and maintaining forward curves is configuration, not custom code.',
  },
  {
    icon: faPlug,
    title: 'Open by design',
    text: 'Your data flows straight into the tools your teams already use: Excel, Python, Java, REST, Databricks, Snowflake and Azure, with no lock-in.',
  },
  {
    icon: faBrain,
    title: 'AI-ready, governed data',
    text: 'Fusion AI and our MCP server let your people and your AI tools work with validated, versioned market data, with your access policies applied to every read and write.',
  },
];

// The major sections of the documentation. Each card opens a section; the links are its main pages.
const SECTIONS = [
  {
    icon: faCompass,
    title: 'Get started',
    text: 'New to OpenDataDSL? Learn the concepts, take a quick tour and run a proof of concept.',
    to: '/docs/discovery/',
    links: [
      ['Discovery guides', '/docs/discovery/'],
      ['Quick start', '/docs/discovery/quick-start'],
      ['Proof of concept', '/docs/category/proof-of-concept'],
      ['Tutorials', '/docs/Tutorials/'],
    ],
  },
  {
    icon: faDesktop,
    title: 'Use the platform',
    text: 'Find, view and work with your data in the web portal, in Excel and from the command line.',
    to: '/docs/user',
    links: [
      ['User guides', '/docs/user'],
      ['Web portal', '/docs/user/portal'],
      ['Excel add-in', '/docs/user/excel'],
      ['Command line', '/docs/user/cli'],
    ],
  },
  {
    icon: faPuzzlePiece,
    title: 'Extensions',
    text: 'Ready-made apps for the portal and Excel, and how to build and publish your own.',
    to: '/docs/extensions',
    links: [
      ['Extension catalogue', '/docs/extensions'],
      ['Building extensions', '/docs/category/building-extensions'],
      ['Dataset Manager', '/docs/category/dataset-manager'],
      ['Smart Data', '/docs/category/smart-data'],
    ],
  },
  {
    icon: faRobot,
    title: 'Fusion AI',
    text: 'AI assistants, agents and governed playbooks, and how to connect your own AI tools over MCP.',
    to: '/docs/category/fusion-ai',
    links: [
      ['Fusion AI', '/docs/category/fusion-ai'],
      ['Playbooks', '/docs/category/playbooks'],
      ['MCP server', '/docs/product/mcp/overview'],
      ['Claude plugin', '/docs/product/mcp/claude-plugin'],
    ],
  },
  {
    icon: faLayerGroup,
    title: 'Topics',
    text: 'Deep dives into how the platform works: curves, loading, automation, alerts and policies.',
    to: '/docs/category/topics',
    links: [
      ['Forward curves', '/docs/category/forward-curves'],
      ['Smart curves', '/docs/category/smart-curves--'],
      ['Data loading', '/docs/category/data-loading'],
      ['Automation', '/docs/category/automation'],
      ['Alerts', '/docs/category/alerts'],
      ['Policies', '/docs/topics/policies'],
    ],
  },
  {
    icon: faCode,
    title: 'Build and integrate',
    text: 'The ODSL language, the REST API and our SDKs, for scripts, applications and integrations.',
    to: '/docs/odsl',
    links: [
      ['ODSL language', '/docs/odsl'],
      ['REST API', '/docs/api/rest/rest'],
      ['API reference', '/api-reference'],
      ['JSON formats', '/docs/api/json/overview'],
      ['Python SDK', '/docs/sdk/python/getting-started'],
      ['Java SDK', '/docs/sdk/java'],
    ],
  },
  {
    icon: faDatabase,
    title: 'Data',
    text: 'The market data we collect, who it comes from, and the public insights and components you can reuse.',
    to: '/docs/data/catalog',
    links: [
      ['Data catalogue', '/docs/data/catalog'],
      ['Data providers', '/docs/data/providers'],
      ['Public insights', '/docs/public/insights'],
      ['HTML components', '/docs/category/html-components'],
    ],
  },
  {
    icon: faShieldAlt,
    title: 'IT and security',
    text: 'How the platform is hosted and secured, and how to use your own Azure infrastructure.',
    to: '/docs/it/security',
    links: [
      ['Security', '/docs/it/security'],
      ['IT FAQ', '/docs/it/faq'],
      ['Custom infrastructure', '/docs/category/custom-infrastructure'],
    ],
  },
  {
    icon: faBook,
    title: 'Reference and releases',
    text: 'Conventions, codes and rules, what has changed and what is coming next.',
    to: '/docs/category/reference',
    links: [
      ['Reference', '/docs/category/reference'],
      ['Release notes', '/docs/product/Release-Notes'],
      ['Data release notes', '/docs/data/Release-Notes'],
      ['Roadmap', '/docs/category/roadmap'],
    ],
  },
  {
    icon: faGraduationCap,
    title: 'Training',
    text: 'Structured courses for business users, technical users and administrators.',
    to: '/training/',
    links: [
      ['User training', '/training/user/'],
      ['Technical training', '/training/technical/'],
      ['Administrator training', '/training/administrator/'],
    ],
  },
];

function Hero() {
  const {extensions = []} = usePluginData('extension-catalog') || {};
  return (
    <header className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.eyebrow}>OpenDataDSL documentation</div>
        <h1 className={styles.heroTitle}>
          A platform, <span className={styles.highlight}>not a product</span>
        </h1>
        <p className={styles.lead}>
          OpenDataDSL is the market data management platform for energy and commodities.
          Everything we build, you can build too, so you decide what gets built and when.
        </p>
        <div className={styles.actions}>
          <Link className={styles.primaryButton} to="/docs/discovery/">
            Get started <FontAwesomeIcon icon={faArrowRight} />
          </Link>
          <Link className={styles.secondaryButton} to="/docs/extensions">
            Explore {extensions.length > 0 ? `${extensions.length} extensions` : 'the extensions'}
          </Link>
          <a className={styles.textLink} href="https://portal.opendatadsl.com">Open the portal</a>
        </div>
      </div>
    </header>
  );
}

function Principles() {
  return (
    <section className={styles.principles}>
      <div className={styles.container}>
        <div className={styles.principleGrid}>
          {PRINCIPLES.map((p) => (
            <div key={p.title} className={styles.principle}>
              <div className={styles.principleIcon}><FontAwesomeIcon icon={p.icon} /></div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sections() {
  return (
    <section className={styles.sections}>
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <div className={styles.eyebrowDark}>Find your way</div>
          <h2>Explore the documentation</h2>
        </div>
        <div className={styles.sectionGrid}>
          {SECTIONS.map((s) => (
            <div key={s.title} className={styles.card}>
              <Link to={s.to} className={styles.cardHead}>
                <span className={styles.cardIcon}><FontAwesomeIcon icon={s.icon} /></span>
                <span className={styles.cardTitle}>{s.title}</span>
              </Link>
              <p className={styles.cardText}>{s.text}</p>
              <ul className={styles.cardLinks}>
                {s.links.map(([label, to]) => (
                  <li key={to}><Link to={to}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className={styles.closing}>
      <div className={styles.container}>
        <div className={styles.closingInner}>
          <div>
            <h3>What's new</h3>
            <p>The latest additions and changes to the platform and its documentation.</p>
          </div>
          <div className={styles.closingActions}>
            <Link className={styles.primaryButton} to="/docs/tags/new">Latest updates</Link>
            <a className={styles.secondaryButtonDark} href="https://www.opendatadsl.com">Visit our website</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title}`}
      description="Documentation for OpenDataDSL, the market data management platform for energy and commodities">
      <main>
        <CookieConsent location="top" overlay>We use cookies to personalise content and to analyse our traffic, if you continue we'll assume that you are happy to receive them. For more information, see our <a href="/legal/Cookie-Policy">cookie policy</a></CookieConsent>
        <Hero />
        <Principles />
        <Sections />
        <Closing />

        <div className={styles.hidden} itemScope itemType="https://schema.org/WebSite">
          <meta itemProp="url" content="https://www.opendatadsl.com/"/>
          <form itemProp="potentialAction" itemScope itemType="https://schema.org/SearchAction">
            <meta itemProp="target" content="https://www.opendatadsl.com/search?q={search_term_string}"/>
            <input itemProp="query-input" type="text" name="search_term_string" required/>
            <input type="submit"/>
          </form>
        </div>
      </main>
    </Layout>
  );
}
