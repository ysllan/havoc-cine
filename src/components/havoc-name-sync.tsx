import { useEffect, useRef, useState } from "react";
import { fetchProfileAlias, nameEquals, pushNameToProfileAlias } from "@/lib/account/name-sync";
import { createNameSyncSession } from "@/lib/account/name-sync-session";
import { bindNameSyncState } from "@/lib/account/name-sync-state";
import { useProfiles } from "@/lib/profiles";
import { currentAuthor, subscribeAuthor } from "@/lib/theme-auth";
import { useTogether } from "@/lib/together/provider";

function isNuvioActive(activeProfileId?: string): boolean {
  if (activeProfileId?.startsWith("nuvio-")) return true;
  if (typeof localStorage === "undefined") return false;
  return (
    localStorage.getItem("havoc.account-provider") === "nuvio" ||
    Boolean(localStorage.getItem("havoc.settings.shared")?.includes('"accountProvider":"nuvio"'))
  );
}

export function HavocNameSync() {
  const [author, setAuthor] = useState(currentAuthor);
  const { displayName, setDisplayName } = useTogether();
  const { activeProfile, updateProfile } = useProfiles();
  const latest = useRef({ displayName, activeProfile, setDisplayName, updateProfile });
  latest.current = { displayName, activeProfile, setDisplayName, updateProfile };
  const sessionRef = useRef<ReturnType<typeof createNameSyncSession> | null>(null);

  useEffect(() => subscribeAuthor(() => setAuthor(currentAuthor())), []);

  useEffect(() => {
    if (!author?.handle) return;
    const accountId = author.id;
    const handle = author.handle;
    const session = createNameSyncSession({
      name: latest.current.displayName,
      load: () => fetchProfileAlias(handle, accountId),
      save: (name) => {
        // Never overwrite Havoc Cine author alias with a secondary profile or Nuvio profile name
        const isNuvio = isNuvioActive(latest.current.activeProfile?.id);
        if (isNuvio || latest.current.activeProfile?.isPrimary === false) {
          return Promise.resolve();
        }
        return pushNameToProfileAlias(name, accountId);
      },
      apply: (alias) => {
        const current = latest.current;
        if (!nameEquals(alias, current.displayName)) current.setDisplayName(alias);
        // Havoc Cine author alias must ONLY ever sync to the primary Stremio/Havoc Cine profile.
        // It must NEVER rename Nuvio cloud profiles or secondary family profiles.
        const isNuvio = isNuvioActive(current.activeProfile?.id);
        if (
          !isNuvio &&
          current.activeProfile &&
          current.activeProfile.isPrimary !== false &&
          !current.activeProfile.kid &&
          !nameEquals(alias, current.activeProfile.name)
        ) {
          current.updateProfile(current.activeProfile.id, { name: alias });
        }
      },
      status: (phase) => binding.publish(phase),
    });
    const binding = bindNameSyncState(accountId, () => {
      void session.retry();
    });
    sessionRef.current = session;
    void session.start();
    return () => {
      session.dispose();
      binding.dispose();
      if (sessionRef.current === session) sessionRef.current = null;
    };
  }, [author?.id, author?.handle]);

  useEffect(() => {
    if (isNuvioActive(activeProfile?.id) || activeProfile?.isPrimary === false) return;
    sessionRef.current?.update(displayName);
  }, [displayName, activeProfile?.isPrimary]);

  return null;
}
