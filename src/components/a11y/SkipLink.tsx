import { useLanguage } from '../../context/LanguageContext';
import { useSkipLink } from '../../hooks/useAccessibility';

/**
 * Skip to main content link for keyboard navigation
 * Hidden by default, visible on focus
 */
export function SkipLink() {
  const { t } = useLanguage();
  const { skipToContent } = useSkipLink('main-content');

  return (
    <button
      onClick={skipToContent}
      className="button button-primary sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:px-5"
    >
      {t('ui.skip')}
    </button>
  );
}
