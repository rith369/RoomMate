import { useCallback, useEffect, useMemo, useState } from 'react';
import { getRoomById } from '../data/rooms';
import type { RoomListing } from '../types';
import { useLocalStorage } from './useLocalStorage';

const COMPARE_STORAGE_KEY = 'roommate_compare_ids_v1';
export const MAX_COMPARE_ROOMS = 3;

export function useRoomComparison() {
  const [compareIds, setCompareIds] = useLocalStorage<string[]>(
    COMPARE_STORAGE_KEY,
    []
  );
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [compareNotice, setCompareNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!compareNotice) return;
    const timer = window.setTimeout(() => setCompareNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [compareNotice]);

  const comparedRooms = useMemo<RoomListing[]>(() => {
    return compareIds
      .map((id) => getRoomById(id))
      .filter((room): room is RoomListing => Boolean(room));
  }, [compareIds]);

  const isComparing = useCallback(
    (roomId: string) => compareIds.includes(roomId),
    [compareIds]
  );

  const toggleCompare = useCallback(
    (roomId: string) => {
      if (compareIds.includes(roomId)) {
        setCompareIds((prev) => prev.filter((id) => id !== roomId));
        setCompareNotice(null);
        return;
      }
      if (compareIds.length >= MAX_COMPARE_ROOMS) {
        setCompareNotice(
          `You can compare up to ${MAX_COMPARE_ROOMS} rooms at a time. Remove one to add another.`
        );
        return;
      }
      setCompareIds((prev) => [...prev, roomId]);
      setCompareNotice(null);
    },
    [compareIds, setCompareIds]
  );

  const removeFromCompare = useCallback(
    (roomId: string) => {
      setCompareIds((prev) => prev.filter((id) => id !== roomId));
    },
    [setCompareIds]
  );

  const clearCompare = useCallback(() => {
    setCompareIds([]);
    setIsCompareModalOpen(false);
    setCompareNotice(null);
  }, [setCompareIds]);

  return {
    compareIds,
    comparedRooms,
    isComparing,
    toggleCompare,
    removeFromCompare,
    clearCompare,
    isCompareModalOpen,
    setIsCompareModalOpen,
    compareNotice,
  };
}
