import React, { memo } from 'react';
import { useTranslation } from '../../context/LocaleContext';

function SkipToContent() {
  const { t } = useTranslation();
  return (
    <a href="#main-content" className="skip-to-content">
      {t('a11y.skipToContent')}
    </a>
  );
}

export default memo(SkipToContent);
