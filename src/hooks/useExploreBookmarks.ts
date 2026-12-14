import { useCallback, useEffect, useState } from 'react';

const EXPLORE_BOOKMARKS_KEY = 'roommate_explore_bookmarks_v1';
const BOOKMARKS_SYNC_EVENT = 'roommate-explore-bookmarks-sync';

function readStoredBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(EXPLORE_BOOKMARKS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

function writeStoredBookmarks(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(EXPLORE_BOOKMARKS_KEY, JSON.stringify(ids));
    window.dispatchEvent(
      new CustomEvent<string[]>(BOOKMARKS_SYNC_EVENT, { detail: ids })
    );
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

export function useExploreBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(readStoredBookmarks);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === EXPLORE_BOOKMARKS_KEY) {
        setBookmarkedIds(readStoredBookmarks());
      }
    };

    const handleSync = (event: Event) => {
      const customEvent = event as CustomEvent<string[]>;
      if (Array.isArray(customEvent.detail)) {
        setBookmarkedIds(customEvent.detail);
      } else {
        setBookmarkedIds(readStoredBookmarks());
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(BOOKMARKS_SYNC_EVENT, handleSync);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(BOOKMARKS_SYNC_EVENT, handleSync);
    };
  }, []);

  const isBookmarked = useCallback(
    (articleId: string) => bookmarkedIds.includes(articleId),
    [bookmarkedIds]
  );

  const toggleBookmark = useCallback((articleId: string) => {
    const current = readStoredBookmarks();
    const exists = current.includes(articleId);
    const next = exists
      ? current.filter((id) => id !== articleId)
      : [articleId, ...current];
    setBookmarkedIds(next);
    writeStoredBookmarks(next);
  }, []);

  return {
    bookmarkedIds,
    bookmarkCount: bookmarkedIds.length,
    isBookmarked,
    toggleBookmark,
  };
}
