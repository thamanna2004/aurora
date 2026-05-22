import React, { memo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from '../../context/LocaleContext';

const BASE_URL = 'https://www.aurora-hotels.com';

function PageMeta({
  title,
  description,
  path = '/',
  image = '/og-image.jpg',
  noindex = false,
}) {
  const { t, config } = useTranslation();
  const siteName = t('meta.siteName');
  const defaultDesc = description ?? t('meta.homeDescription');
  const fullTitle = title
    ? `${title} | ${siteName}`
    : `${siteName} | ${t('meta.tagline')}`;
  const url = `${BASE_URL}${path === '/' ? '' : path}`;

  return (
    <Helmet>
      <html lang={config.htmlLang} />
      <title>{fullTitle}</title>
      <meta name="description" content={defaultDesc} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      <link rel="canonical" href={url} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={defaultDesc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${BASE_URL}${image}`} />
      <meta property="og:locale" content={config.htmlLang.replace('-', '_')} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={defaultDesc} />
      <meta name="twitter:image" content={`${BASE_URL}${image}`} />
    </Helmet>
  );
}

export default memo(PageMeta);
