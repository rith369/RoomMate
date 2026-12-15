import { useCallback, useEffect, useMemo, useState } from 'react';
import type { MutualMatchStatus, RoommateMatchRecord } from '../types';

const ROOMMATE_MATCHES_KEY = 'roommate_matches_v1';
const ROOMMATE_MATCHES_SYNC_EVENT = 'roommate-matches-sync';

type StoredMatchesByAccount = Record<
  string,
  Record<string, RoommateMatchRecord>
>;

const INITIAL_INCOMING_BY_ACCOUNT: Record<string, string[]> = {
  'demo-sophea': ['rm-sreymom', 'rm-thida'],
  'demo-dara': ['rm-pheakdey', 'rm-narith'],
};

const DEFAULT_INCOMING_CANDIDATE_IDS = ['rm-sreymom', 'rm-vannak'];

function buildSeededAccountMatches(
  accountId: string
): Record<string, RoommateMatchRecord> {
  const incomingIds =
    INITIAL_INCOMING_BY_ACCOUNT[accountId] ?? DEFAULT_INCOMING_CANDIDATE_IDS;
  const nowIso = '2026-12-14T10:00:00.000Z';
  const result: Record<string, RoommateMatchRecord> = {};

  for (const roommateId of incomingIds) {
    result[roommateId] = {
      roommateId,
      userAgreed: false,
      candidateAgreed: true,
      updatedAt: nowIso,
    };
  }

  return result;
}

function readStoredMatchesMap(): StoredMatchesByAccount {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(ROOMMATE_MATCHES_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as StoredMatchesByAccount;
    }
    return {};
  } catch {
    return {};
  }
}

function writeStoredMatchesMap(nextMap: StoredMatchesByAccount): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ROOMMATE_MATCHES_KEY, JSON.stringify(nextMap));
    window.dispatchEvent(
      new CustomEvent<StoredMatchesByAccount>(ROOMMATE_MATCHES_SYNC_EVENT, {
        detail: nextMap,
      })
    );
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

export function resetRoommateMatchesStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(ROOMMATE_MATCHES_KEY);
    window.dispatchEvent(
      new CustomEvent<StoredMatchesByAccount>(ROOMMATE_MATCHES_SYNC_EVENT, {
        detail: {},
      })
    );
  } catch {
    // Ignore storage errors
  }
}

export function deriveMutualMatchStatus(
  record: Pick<RoommateMatchRecord, 'userAgreed' | 'candidateAgreed'>
): MutualMatchStatus {
  if (record.userAgreed && record.candidateAgreed) return 'mutual_match';
  if (!record.userAgreed && record.candidateAgreed) return 'incoming_request';
  if (record.userAgreed && !record.candidateAgreed) return 'request_sent';
  return 'unmatched';
}

export function useRoommateMatches(accountId: string) {
  const [matchesByAccount, setMatchesByAccount] =
    useState<StoredMatchesByAccount>(readStoredMatchesMap);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === ROOMMATE_MATCHES_KEY) {
        setMatchesByAccount(readStoredMatchesMap());
      }
    };

    const handleSync = (event: Event) => {
      const customEvent = event as CustomEvent<StoredMatchesByAccount>;
      if (
        customEvent.detail &&
        typeof customEvent.detail === 'object' &&
        !Array.isArray(customEvent.detail)
      ) {
        setMatchesByAccount(customEvent.detail);
      } else {
        setMatchesByAccount(readStoredMatchesMap());
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener(ROOMMATE_MATCHES_SYNC_EVENT, handleSync);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(ROOMMATE_MATCHES_SYNC_EVENT, handleSync);
    };
  }, []);

  const accountMatches = useMemo<Record<string, RoommateMatchRecord>>(() => {
    return (
      matchesByAccount[accountId] ?? buildSeededAccountMatches(accountId)
    );
  }, [matchesByAccount, accountId]);

  const getMatchRecord = useCallback(
    (roommateId: string): RoommateMatchRecord => {
      return (
        accountMatches[roommateId] ?? {
          roommateId,
          userAgreed: false,
          candidateAgreed: false,
          updatedAt: '',
        }
      );
    },
    [accountMatches]
  );

  const getMatchStatus = useCallback(
    (roommateId: string): MutualMatchStatus => {
      return deriveMutualMatchStatus(getMatchRecord(roommateId));
    },
    [getMatchRecord]
  );

  const updateCandidateRecord = useCallback(
    (
      roommateId: string,
      updater: (current: RoommateMatchRecord) => RoommateMatchRecord
    ): MutualMatchStatus => {
      const latestMap = readStoredMatchesMap();
      const currentForAccount =
        latestMap[accountId] ?? buildSeededAccountMatches(accountId);
      const currentRecord = currentForAccount[roommateId] ?? {
        roommateId,
        userAgreed: false,
        candidateAgreed: false,
        updatedAt: '',
      };

      const nextRecord = updater(currentRecord);
      const nextMap: StoredMatchesByAccount = {
        ...latestMap,
        [accountId]: {
          ...currentForAccount,
          [roommateId]: nextRecord,
        },
      };

      setMatchesByAccount(nextMap);
      writeStoredMatchesMap(nextMap);
      return deriveMutualMatchStatus(nextRecord);
    },
    [accountId]
  );

  const agreeToMatch = useCallback(
    (roommateId: string): MutualMatchStatus => {
      return updateCandidateRecord(roommateId, (curr) => ({
        ...curr,
        userAgreed: true,
        updatedAt: new Date().toISOString(),
      }));
    },
    [updateCandidateRecord]
  );

  const simulateCandidateAgree = useCallback(
    (roommateId: string): MutualMatchStatus => {
      return updateCandidateRecord(roommateId, (curr) => ({
        ...curr,
        candidateAgreed: true,
        updatedAt: new Date().toISOString(),
      }));
    },
    [updateCandidateRecord]
  );

  const withdrawMatch = useCallback(
    (roommateId: string): void => {
      updateCandidateRecord(roommateId, (curr) => ({
        ...curr,
        userAgreed: false,
        updatedAt: new Date().toISOString(),
      }));
    },
    [updateCandidateRecord]
  );

  const mutualMatchCount = useMemo(() => {
    return Object.values(accountMatches).filter(
      (record) => deriveMutualMatchStatus(record) === 'mutual_match'
    ).length;
  }, [accountMatches]);

  const incomingRequestCount = useMemo(() => {
    return Object.values(accountMatches).filter(
      (record) => deriveMutualMatchStatus(record) === 'incoming_request'
    ).length;
  }, [accountMatches]);

  return {
    getMatchRecord,
    getMatchStatus,
    agreeToMatch,
    simulateCandidateAgree,
    withdrawMatch,
    mutualMatchCount,
    incomingRequestCount,
  };
}
