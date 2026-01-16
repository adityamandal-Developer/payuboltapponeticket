import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, AppStateStatus, Platform } from 'react-native';
import {
  check,
  request,
  checkMultiple,
  requestMultiple,
  PERMISSIONS,
  RESULTS,
  PermissionStatus,
} from 'react-native-permissions';

type Options = {
  /** Require background location permission? */
  requireBackground?: boolean;
  /** Prefer precise (fine) location on Android; if false, coarse is enough. iOS precise is not exposed via RNPermissions. */
  preferPreciseAndroid?: boolean;
  /** Re-check permission when app returns to foreground (e.g., after user visits Settings). Default: true */
  recheckOnAppFocus?: boolean;
};

type State = {
  // Raw statuses
  whenInUseStatus?: PermissionStatus;      // iOS: LOCATION_WHEN_IN_USE, Android: derived from fine/coarse
  alwaysStatus?: PermissionStatus;         // iOS: LOCATION_ALWAYS
  fineStatus?: PermissionStatus;           // Android only
  coarseStatus?: PermissionStatus;         // Android only
  backgroundStatus?: PermissionStatus;     // iOS/Android
};

export type LocationPermissionSummary = {
  /** Foreground OK for your needs (see preferPreciseAndroid). */
  hasForeground: boolean;
  /** Background OK (if requested). */
  hasBackground: boolean;
  /** Blocked = user must go to Settings. */
  isBlocked: boolean;
  /** Some form of permission is possible to request in-app. */
  canAskInApp: boolean;
  /** A compact union of current statuses for debugging/UI. */
  snapshot: State;
};

const isAndroid = Platform.OS === 'android';
const isIOS = Platform.OS === 'ios';
const ANDROID_Q_PLUS = isAndroid && Number(Platform.Version) >= 29; // Android 10+

function mergeStatusesForForeground(
  st: State,
  preferPreciseAndroid: boolean
): { hasForeground: boolean; isBlocked: boolean; canAskInApp: boolean } {
  if (isIOS) {
    const s = st.whenInUseStatus;
    const isBlocked = s === RESULTS.BLOCKED;
    const canAskInApp = s === RESULTS.DENIED || s === RESULTS.LIMITED || s === RESULTS.UNAVAILABLE;
    const hasForeground = s === RESULTS.GRANTED /* LIMITED not used for location here */;
    return { hasForeground, isBlocked, canAskInApp: !isBlocked };
  }

  // Android
  const fine = st.fineStatus;
  const coarse = st.coarseStatus;

  const fineGranted = fine === RESULTS.GRANTED;
  const coarseGranted = coarse === RESULTS.GRANTED;

  const foregroundBlocked = (preferPreciseAndroid ? fine : (fine ?? RESULTS.DENIED)) === RESULTS.BLOCKED
    || (!preferPreciseAndroid && coarse === RESULTS.BLOCKED && !fineGranted);

  // If we prefer precise, require fine; else accept fine OR coarse.
  const hasForeground = preferPreciseAndroid ? fineGranted : (fineGranted || coarseGranted);

  // Askable if not blocked and not already granted
  const canAskInApp =
    (!foregroundBlocked) &&
    !(hasForeground);

  return { hasForeground, isBlocked: foregroundBlocked, canAskInApp };
}

function statusToBool(s?: PermissionStatus) {
  return s === RESULTS.GRANTED;
}

/** Hook */
export function useLocationPermission(opts: Options = {}) {
  const {
    requireBackground = false,
    preferPreciseAndroid = true,
    recheckOnAppFocus = true,
  } = opts;

  const [state, setState] = useState<State>({});

  const getIosPerms = () => ({
    whenInUse: PERMISSIONS.IOS.LOCATION_WHEN_IN_USE,
    always: PERMISSIONS.IOS.LOCATION_ALWAYS,
  });

  const getAndroidPerms = () => ({
    fine: PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
    coarse: PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
    background: PERMISSIONS.ANDROID.ACCESS_BACKGROUND_LOCATION,
  });

  const readStatuses = useCallback(async (): Promise<State> => {
    if (isIOS) {
      const { whenInUse, always } = getIosPerms();
      const [w, a] = await Promise.all([check(whenInUse), check(always)]);
      return { whenInUseStatus: w, alwaysStatus: a, backgroundStatus: a };
    } else {
      const { fine, coarse, background } = getAndroidPerms();
      const multi = await checkMultiple([fine, coarse, background]);
      return {
        fineStatus: multi[fine],
        coarseStatus: multi[coarse],
        backgroundStatus: multi[background],
      };
    }
  }, []);

  const setStatuses = useCallback(async () => {
    const s = await readStatuses();
    // Derive whenInUseStatus on Android for unified snapshot
    if (isAndroid) {
      const whenInUse =
        (preferPreciseAndroid ? s.fineStatus : (s.fineStatus === RESULTS.GRANTED ? s.fineStatus : s.coarseStatus)) ?? RESULTS.DENIED;
      setState({ ...s, whenInUseStatus: whenInUse });
    } else {
      setState(s);
    }
  }, [readStatuses, preferPreciseAndroid]);

  useEffect(() => {
    setStatuses();
  }, [setStatuses]);

  // Re-check when returning from Settings / background
  useEffect(() => {
    if (!recheckOnAppFocus) return;
    const handler = (status: AppStateStatus) => {
      if (status === 'active') setStatuses();
    };
    const sub = AppState.addEventListener('change', handler);
    return () => sub.remove();
  }, [recheckOnAppFocus, setStatuses]);

  const requestForeground = useCallback(async (): Promise<State> => {
    if (isIOS) {
      const { whenInUse } = getIosPerms();
      const w = await request(whenInUse);
      const a = state.alwaysStatus ?? (await check(getIosPerms().always));
      const next: State = { ...state, whenInUseStatus: w, alwaysStatus: a, backgroundStatus: a };
      setState(next);
      return next;
    } else {
      const { fine, coarse } = getAndroidPerms();
      // Ask for fine; OS may grant only coarse (approximate).
      const req = preferPreciseAndroid ? [fine] : [coarse];
      const resMulti = await requestMultiple(req);
      const fineS = resMulti[fine] ?? (await check(fine));
      const coarseS = resMulti[coarse] ?? (await check(coarse));
      const next: State = { ...state, fineStatus: fineS, coarseStatus: coarseS };
      // derive whenInUse
      next.whenInUseStatus = preferPreciseAndroid ? fineS : (fineS === RESULTS.GRANTED ? fineS : coarseS);
      setState(next);
      return next;
    }
  }, [state, preferPreciseAndroid]);

  const requestBackground = useCallback(async (): Promise<State> => {
    if (!requireBackground) return state;

    if (isIOS) {
      // iOS best practice: WHEN_IN_USE first, then ALWAYS
      const { whenInUse, always } = getIosPerms();
      const w = await check(whenInUse);
      if (w !== RESULTS.GRANTED) {
        await request(whenInUse);
      }
      const a = await request(always);
      const next: State = { ...state, alwaysStatus: a, backgroundStatus: a };
      setState(next);
      return next;
    } else {
      // Android Q+ needs a separate BACKGROUND request. Below Q, foreground implies background.
      if (!ANDROID_Q_PLUS) {
        const next: State = { ...state, backgroundStatus: RESULTS.GRANTED };
        setState(next);
        return next;
      }
      const { background } = getAndroidPerms();
      const b = await request(background);
      const next: State = { ...state, backgroundStatus: b };
      setState(next);
      return next;
    }
  }, [state, requireBackground]);

  const requestAll = useCallback(async (): Promise<LocationPermissionSummary> => {
    // 1) Foreground
    let s = await requestForeground();

    // 2) Background (if needed)
    if (requireBackground) {
      // Only attempt if we have some foreground access
      const { hasForeground } = mergeStatusesForForeground(s, preferPreciseAndroid);
      if (hasForeground) {
        s = await requestBackground();
      }
    }

    return summarize(s, preferPreciseAndroid, requireBackground);
  }, [requestForeground, requestBackground, preferPreciseAndroid, requireBackground]);

  const ensure = useCallback(async (): Promise<LocationPermissionSummary> => {
    await setStatuses();
    let summary = summarize(
      { ...state, ...(await readStatuses()) },
      preferPreciseAndroid,
      requireBackground
    );

    // If blocked, open settings path is needed
    if (summary.isBlocked) return summary;

    // If not granted, try in-app request
    if (!summary.hasForeground || (requireBackground && !summary.hasBackground)) {
      summary = await requestAll();
    }
    return summary;
  }, [readStatuses, requestAll, requireBackground, preferPreciseAndroid, setStatuses, state]);

  const summary = useMemo(
    () => summarize(state, preferPreciseAndroid, requireBackground),
    [state, preferPreciseAndroid, requireBackground]
  );

  return {
    /** Latest summarized state (booleans + raw snapshot) */
    ...summary,
    /** Re-check statuses now */
    refresh: setStatuses,
    /** Request foreground (and background if requireBackground) via system dialogs */
    request: requestAll,
    /** Ensure usable permission; will prompt if possible, otherwise return blocked */
    ensure
  };
}

function summarize(
  s: State,
  preferPreciseAndroid: boolean,
  requireBackground: boolean
): LocationPermissionSummary {
  const { hasForeground, isBlocked, canAskInApp } = mergeStatusesForForeground(s, preferPreciseAndroid);

  // Background
  const hasBackground = requireBackground
    ? statusToBool(s.backgroundStatus)
    : hasForeground;

  return {
    hasForeground,
    hasBackground,
    isBlocked,
    canAskInApp,
    snapshot: s,
  };
}
