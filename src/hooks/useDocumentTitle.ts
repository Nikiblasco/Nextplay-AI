import { useEffect } from 'react';

const APP_NAME = 'NextPlay AI';

/** Sets the browser tab title, e.g. "Matches · NextPlay AI". With no title, just the app name. */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME;
  }, [title]);
}
