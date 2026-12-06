import { useEffect } from 'react';

/** Sets the browser tab title per page (helps SEO and screen-reader users). */
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Little Lemon` : 'Little Lemon | Mediterranean Restaurant in Chicago';
  }, [title]);
}
