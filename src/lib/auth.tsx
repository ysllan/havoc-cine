import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { stremioSourceProfileId, useProfiles, type Profile } from "./profiles";
import { getUser, login as apiLogin, invalidateLibraryCache, type User } from "./stremio";
import { clearWatchedFlags } from "./watched-flag";
import { clearMovieWatched } from "./movie-watched";
import { clearManualWatched } from "./manual-watched";
import { clearStremioFreshWatched } from "./stremio-watched-sync";
import { resetReconciledStremioWatched } from "./stremio-watched-pull";
import { clearAllLocalCw } from "./local-cw";
import { clearAllResumeForProfile } from "./resume";
import { clearCwCache } from "./continue-watching";
import { clearWatchlistCache } from "./watchlist";
import { stremioSessionKey, writeStremioSession } from "./stremio-session";

type Session = { authKey: string; user: User };
type AuthValue = {
  user: User | null;
  authKey: string | null;
  signIn: (email: string, password: string, remember?: boolean) => Promise<void>;
  signInWithKey: (authKey: string) => Promise<void>;
  signOut: () => void;
};

function readProfileSession(id: string): Session | null {
  try {
    const raw = localStorage.getItem(stremioSessionKey(id));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Session;
    if (!parsed?.authKey || !parsed?.user) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeProfileSession(id: string, session: Session | null): void {
  try {
    writeStremioSession(id, session ? JSON.stringify(session) : null);
  } catch {
    return;
  }
}

import { isNuvioProviderActive } from "./active-profile-id";

export function readActiveStremioAuthKey(): string | null {
  if (isNuvioProviderActive()) return null;
  try {
    const raw = localStorage.getItem("havoc.profiles.v1");
    if (!raw) return null;
    const state = JSON.parse(raw) as { profiles?: Profile[]; activeId?: string | null };
    const profiles = Array.isArray(state.profiles) ? state.profiles : [];
    const active = profiles.find((p) => p.id === state.activeId) ?? null;
    const sourceId = stremioSourceProfileId(active, profiles);
    if (!sourceId) return null;
    return readProfileSession(sourceId)?.authKey ?? null;
  } catch {
    return null;
  }
}

export function readPrimaryStremioSession(): Session | null {
  try {
    const raw = localStorage.getItem("havoc.profiles.v1");
    if (raw) {
      const state = JSON.parse(raw) as { profiles?: Profile[]; activeId?: string | null };
      const profiles = Array.isArray(state.profiles) ? state.profiles : [];
      const active =
        profiles.find((p) => p.id === state.activeId) ??
        profiles.find((p) => p.isPrimary) ??
        profiles[0] ??
        null;
      const sourceId = stremioSourceProfileId(active, profiles);
      if (sourceId) {
        const sess = readProfileSession(sourceId);
        if (sess) return sess;
      }
      for (const p of profiles) {
        const sess = readProfileSession(p.id);
        if (sess) return sess;
      }
    }
    return readProfileSession("default");
  } catch {
    return null;
  }
}

export function resolveEffectiveStremioAuthKey(authKey?: string | null): string | null {
  if (authKey) return authKey;
  return readPrimaryStremioSession()?.authKey ?? null;
}

export function purgeStremioAccountData(profileId?: string): void {
  const pid = profileId || "default";
  clearWatchedFlags(pid);
  clearWatchedFlags();
  clearMovieWatched(pid);
  clearMovieWatched();
  clearManualWatched(pid);
  clearManualWatched();
  clearStremioFreshWatched(pid);
  resetReconciledStremioWatched();
  clearAllLocalCw(pid);
  clearAllLocalCw();
  clearAllResumeForProfile(pid);
  clearCwCache();
  invalidateLibraryCache();
  clearWatchlistCache(pid);

  try {
    const keys = [
      `havoc.watchedFlag.v1.${pid}`,
      "havoc.watchedFlag.v1",
      `havoc.moviewatched.v1.${pid}`,
      "havoc.moviewatched.v1",
      `havoc.manualwatched.v1.${pid}`,
      "havoc.manualwatched.v1",
      `havoc.manualunwatched.v1.${pid}`,
      "havoc.manualunwatched.v1",
      `havoc.manualwatched.meta.v1.${pid}`,
      "havoc.manualwatched.meta.v1",
      `havoc.manualwatched.dismissed.v1.${pid}`,
      "havoc.manualwatched.dismissed.v1",
      `havoc.manualunwatched.at.v1.${pid}`,
      "havoc.manualunwatched.at.v1",
      `havoc.manualwatched.fromremote.v1.${pid}`,
      "havoc.manualwatched.fromremote.v1",
      `havoc.stremio.freshwatched.v1.${pid}`,
      "havoc.stremio.freshwatched.v1",
      `havoc.localcw.v1.${pid}`,
      "havoc.localcw.v1",
      `havoc.localcw.private.v1.${pid}`,
      `havoc.resume.private.v1.${pid}`,
      "havoc.resume",
      `havoc.cw.dismissed.${pid}`,
      `havoc.cw.dismissed.private.v1.${pid}`,
      `havoc.watchevents.v1.${pid}`,
      `havoc.playback-history.v1.${pid}`,
      `havoc.watchlist.v1.${pid}`,
      "havoc.watchlist.v1",
      `havoc.watchlist.aggregate.v1.${pid}`,
      "havoc.watchlist.aggregate.v1",
      `havoc.watchlistSeriesFinished.v1.${pid}`,
      "havoc.watchlistSeriesFinished.v1",
      `havoc.newEpisodes.dismissed.${pid}`,
    ];
    for (const k of keys) localStorage.removeItem(k);
  } catch {}

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("havoc:watched-changed"));
    window.dispatchEvent(new CustomEvent("havoc:continue-watching-updated"));
    window.dispatchEvent(new CustomEvent("havoc:library-changed"));
    window.dispatchEvent(new CustomEvent("havoc:watchlist-changed"));
  }
}

export function clearPrimaryStremioSession(): void {
  try {
    const raw = localStorage.getItem("havoc.profiles.v1");
    if (raw) {
      const state = JSON.parse(raw) as { profiles?: Profile[]; activeId?: string | null };
      const profiles = Array.isArray(state.profiles) ? state.profiles : [];
      for (const p of profiles) {
        writeProfileSession(p.id, null);
        purgeStremioAccountData(p.id);
      }
    }
    writeProfileSession("default", null);
    purgeStremioAccountData("default");
  } catch {}
}

const Ctx = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { profiles, activeProfile, updateProfile } = useProfiles();
  const sourceId = stremioSourceProfileId(activeProfile, profiles);

  const [session, setSession] = useState<Session | null>(() =>
    sourceId ? readProfileSession(sourceId) : null,
  );
  const [provider, setProvider] = useState<string>(() =>
    typeof localStorage !== "undefined"
      ? localStorage.getItem("havoc.account-provider") || "stremio"
      : "stremio",
  );

  useEffect(() => {
    const handler = () => {
      setProvider(
        typeof localStorage !== "undefined"
          ? localStorage.getItem("havoc.account-provider") || "stremio"
          : "stremio",
      );
    };
    window.addEventListener("havoc:account-provider-changed", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("havoc:account-provider-changed", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const isNuvio = isNuvioProviderActive() || provider === "nuvio";

  useEffect(() => {
    setSession(sourceId ? readProfileSession(sourceId) : null);
  }, [sourceId]);

  // commitSession/signOut can change the Stremio account without a profile
  // event. The owner key reads the session for this exact source profile, so the
  // stored write must land before subscribers recompute it.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("havoc:stremio-account-changed"));
  }, [session, sourceId]);

  const commitSession = useCallback(
    (fresh: Session) => {
      const prevSession = activeProfile ? readProfileSession(activeProfile.id) : null;
      if (prevSession?.user?._id && prevSession.user._id !== fresh.user._id) {
        purgeStremioAccountData(activeProfile?.id ?? "default");
      }
      if (!activeProfile) {
        setSession(fresh);
        return;
      }
      if (activeProfile.shareStremioWith) {
        updateProfile(activeProfile.id, { shareStremioWith: null });
      }
      writeProfileSession(activeProfile.id, fresh);
      setSession(fresh);
    },
    [activeProfile, updateProfile],
  );

  const signIn = useCallback(
    async (email: string, password: string) => {
      commitSession(await apiLogin(email, password));
    },
    [commitSession],
  );

  const signInWithKey = useCallback(
    async (authKey: string) => {
      const key = authKey.trim();
      if (!key) throw new Error("No sign-in key received. Try again.");
      const fetched = await getUser(key).catch(() => null);
      const user: User = fetched?._id ? fetched : { _id: `stremio:${key.slice(0, 10)}`, email: "" };
      commitSession({ authKey: key, user });
    },
    [commitSession],
  );

  const signOut = useCallback(() => {
    if (isNuvioProviderActive()) {
      clearPrimaryStremioSession();
      setSession(null);
      return;
    }
    const pid = activeProfile?.id ?? "default";
    if (!activeProfile) {
      purgeStremioAccountData("default");
      setSession(null);
      return;
    }
    if (activeProfile.shareStremioWith) {
      updateProfile(activeProfile.id, { shareStremioWith: null });
    } else {
      writeProfileSession(activeProfile.id, null);
    }
    purgeStremioAccountData(pid);
    setSession(null);
  }, [activeProfile, updateProfile]);

  const value = useMemo<AuthValue>(
    () => ({
      user: isNuvio ? null : (session?.user ?? null),
      authKey: isNuvio ? null : (session?.authKey ?? null),
      signIn,
      signInWithKey,
      signOut,
    }),
    [isNuvio, session, signIn, signInWithKey, signOut],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth outside AuthProvider");
  return v;
}
