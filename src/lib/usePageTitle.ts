import { useEffect } from 'react';
import { siteConfig } from '../config/site';

export function usePageTitle(title?: string, options: { noindex?: boolean } = {}) {
  useEffect(() => {
    document.title = title ? `${title} | ${siteConfig.brandName}` : `${siteConfig.brandName} Gold Savings`;
    let tag = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (options.noindex) {
      if (!tag) {
        tag = document.createElement('meta');
        tag.name = 'robots';
        document.head.appendChild(tag);
      }
      tag.content = 'noindex, nofollow';
    } else {
      tag?.remove();
    }
  }, [title, options.noindex]);
}
