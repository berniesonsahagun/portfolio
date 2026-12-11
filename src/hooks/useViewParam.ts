import { useCallback, useEffect, useState } from "react";

import { menu, type ViewId } from "@/content";

/** Query parameter that holds the open window, e.g. ?view=about. */
export const VIEW_PARAM = "view";

const VIEW_IDS = new Set<string>(menu.map((item) => item.id));

export function isViewId(value: string | null | undefined): value is ViewId {
  return value != null && VIEW_IDS.has(value);
}

/** The view in the current URL, or null when there is none or it is unknown. */
export function readView(search: string = window.location.search): ViewId | null {
  const value = new URLSearchParams(search).get(VIEW_PARAM);
  return isViewId(value) ? value : null;
}

/** The current URL with ?view= set to `view`, or removed when `view` is null. */
export function urlWithView(view: ViewId | null, href: string = window.location.href): string {
  const url = new URL(href);
  if (view) url.searchParams.set(VIEW_PARAM, view);
  else url.searchParams.delete(VIEW_PARAM);
  return `${url.pathname}${url.search}${url.hash}`;
}

/**
 * Keeps the open window in sync with ?view= so views can be linked and the
 * back/forward buttons open and close windows. No router needed.
 *
 * - On load, ?view=about opens About; an unknown value is dropped from the URL.
 * - openView / closeView push a history entry.
 * - Back/forward re-read the URL.
 */
export function useViewParam() {
  const [view, setView] = useState<ViewId | null>(() => readView());

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has(VIEW_PARAM) && !readView()) {
      window.history.replaceState(window.history.state, "", urlWithView(null));
    }

    const onPopState = () => setView(readView());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const openView = useCallback((next: ViewId) => {
    if (readView() !== next) window.history.pushState(null, "", urlWithView(next));
    setView(next);
  }, []);

  const closeView = useCallback(() => {
    if (readView() !== null) window.history.pushState(null, "", urlWithView(null));
    setView(null);
  }, []);

  return { view, openView, closeView };
}
