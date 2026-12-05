import { defineConfig, type HeadConfig } from 'vitepress';
import { SITE_CONFIG } from '../data/site';

function resolveCanonicalPath(relativePath: string): string {
  if (relativePath === 'index.md') return '/';
  if (relativePath.endsWith('/index.md')) {
    return `/${relativePath.slice(0, -'index.md'.length)}`;
  }
  return `/${relativePath.replace(/\.md$/, '.html')}`;
}

function buildBreadcrumbList(canonicalPath: string, title: string) {
  const items: { name: string; item: string }[] = [
    { name: '首页档案', item: `${SITE_CONFIG.origin}/` },
  ];

  const sectionMap: Record<string, string> = {
    '/indigo-catalog/': '选型与资费总览',
    '/brand-scrolls/': '品牌数据库卷宗',
    '/client-handbook/': '第三方客户端百科',
    '/protocol-lexicon/': '线路与协议知识库',
    '/risk-dossier/': '风险情报与避坑档案',
    '/cost-estimator/': '消费工具与检索',
  };

  for (const [prefix, label] of Object.entries(sectionMap)) {
    if (canonicalPath.startsWith(prefix)) {
      items.push({ name: label, item: `${SITE_CONFIG.origin}${prefix}` });
      if (canonicalPath !== prefix) {
        items.push({ name: title, item: `${SITE_CONFIG.origin}${canonicalPath}` });
      }
      break;
    }
  }

  if (canonicalPath === '/sitemap.html') {
    items.push({ name: title, item: `${SITE_CONFIG.origin}/sitemap.html` });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((entry, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_CONFIG.brand,
  titleTemplate: `:title | ${SITE_CONFIG.brand}`,
  description: SITE_CONFIG.description,
  cleanUrls: false,
  lastUpdated: false,
  appearance: false,
  sitemap: undefined,
  markdown: {
    anchor: {
      permalink: false,
    },
  },
  head: [
    ['meta', { name: 'theme-color', content: '#233d63' }],
    ['meta', { property: 'og:site_name', content: SITE_CONFIG.brand }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: `${SITE_CONFIG.brand} RSS`, href: '/feed.xml' }],
  ],
  transformPageData(pageData) {
    const canonicalPath = resolveCanonicalPath(pageData.relativePath);
    const canonicalUrl = `${SITE_CONFIG.origin}${canonicalPath}`;
    const pageTitle = pageData.title || SITE_CONFIG.brand;
    const pageDesc =
      (pageData.frontmatter?.description as string | undefined) ||
      pageData.description ||
      SITE_CONFIG.description;
    const template = (pageData.frontmatter?.template as string | undefined) || 'longtail-article';
    const updatedAt = (pageData.frontmatter?.updatedAt as string | undefined) || SITE_CONFIG.updatedAt;

    const head: HeadConfig[] = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:title', content: pageTitle }],
      ['meta', { property: 'og:description', content: pageDesc }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:type', content: template === 'home-index' ? 'website' : 'article' }],
    ];

    const schemas: Record<string, unknown>[] = [buildBreadcrumbList(canonicalPath, pageTitle)];

    if (template === 'home-index') {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.brand,
        alternateName: SITE_CONFIG.subbrand,
        url: `${SITE_CONFIG.origin}/`,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_CONFIG.origin}/cost-estimator/search.html?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      });
    } else {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: pageTitle,
        description: pageDesc,
        dateModified: updatedAt,
        datePublished: updatedAt,
        mainEntityOfPage: canonicalUrl,
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.brand,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.brand,
        },
      });
    }

    const faqs = pageData.frontmatter?.faqs as { q: string; a: string }[] | undefined;
    if (Array.isArray(faqs) && faqs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      });
    }

    for (const schema of schemas) {
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(schema)]);
    }

    pageData.frontmatter.head = [...(pageData.frontmatter.head || []), ...head];
  },
});
