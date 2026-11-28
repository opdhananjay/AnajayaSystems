import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Anjaya Systems';
const SITE_URL = 'https://anjayasystems.com';
// 1200×630 JPEG: Facebook, LinkedIn and WhatsApp don't show SVG previews.
const DEFAULT_IMAGE = '/og-image.jpg';
const DEFAULT_IMAGE_ALT = 'Anjaya Systems — business software and custom development';

const BASE_KEYWORDS = [
  'business software India',
  'custom software development',
  'CRM software',
  'GST billing software',
  'inventory management software',
  'web application development',
  'workflow automation',
  'API development and integrations',
  'Anjaya Systems',
];

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.svg`,
  email: 'contact@anjayasystems.com',
  description:
    'Software company building business software products and custom software for small and medium businesses in India.',
};

const LOCAL_BUSINESS_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  email: 'contact@anjayasystems.com',
  description:
    'Business software products and custom software development for growing businesses: web applications, APIs, integrations and workflow automation.',
  areaServed: ['India', 'Global'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mumbai',
    addressCountry: 'IN',
  },
  // Matches the capabilities on /custom-software-development.
  serviceType: [
    'Custom Software Development',
    'Custom Web Application Development',
    'Business Management Systems',
    'CRM and ERP-style Applications',
    'Backend API Development',
    'Third-party Integrations',
    'Workflow Automation',
    'Application Maintenance and Support',
  ],
};

const toAbsoluteUrl = (pathname) => {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return new URL(normalizedPath, SITE_URL).toString();
};

const Seo = ({
  title,
  description,
  pathname,
  keywords = [],
  ogType = 'website',
  image = DEFAULT_IMAGE,
  imageAlt = DEFAULT_IMAGE_ALT,
  noIndex = false,
  breadcrumbs = [],
  schema = [],
}) => {
  const canonicalUrl = toAbsoluteUrl(pathname);
  const absoluteImageUrl = image.startsWith('http') ? image : toAbsoluteUrl(image);
  const mergedKeywords = [...BASE_KEYWORDS, ...keywords];
  const fullTitle = `${title} | ${SITE_NAME}`;
  const pageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: fullTitle,
    description,
    url: canonicalUrl,
  };

  // breadcrumbs: [{ name, path }] from the homepage down to this page.
  const breadcrumbSchema = breadcrumbs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: toAbsoluteUrl(b.path),
        })),
      }
    : null;

  const googleSearchConsoleVerification = import.meta.env.VITE_GSC_VERIFICATION;

  return (
    <Helmet prioritizeSeoTags>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={mergedKeywords.join(', ')} />
      <meta name="robots" content={noIndex ? 'noindex, nofollow' : 'index, follow'} />
      <link rel="canonical" href={canonicalUrl} />

      <meta name="author" content={SITE_NAME} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={absoluteImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImageUrl} />

      {googleSearchConsoleVerification && (
        <meta name="google-site-verification" content={googleSearchConsoleVerification} />
      )}

      <script type="application/ld+json">{JSON.stringify(ORGANIZATION_SCHEMA)}</script>
      <script type="application/ld+json">{JSON.stringify(LOCAL_BUSINESS_SCHEMA)}</script>
      <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
      {breadcrumbSchema && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      )}
      {schema.map((item, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(item)}</script>
      ))}
    </Helmet>
  );
};

export default Seo;
