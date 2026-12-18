import { useEffect } from "react";
import { subscribeSecretsReady } from "@/lib/secret-store";
import { startupMarkOnce } from "@/lib/startup-trace";

/**
 * Critical startup recovery. Account-dependent providers are deliberately not
 * mounted until the secret store announces itself.
 */
export function BootRecovery({
  onContinue,
  onSplashReady,
}: {
  onContinue: () => void;
  onSplashReady: () => void;
}) {
  useEffect(() => {
    onSplashReady();
  }, [onSplashReady]);

  useEffect(
    () =>
      subscribeSecretsReady(() => {
        startupMarkOnce("boot.secrets.recovered");
        onContinue();
      }),
    [onContinue],
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#070709] px-6 text-[#f4f4f6]">
      <div
        role="alert"
        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0f1014] p-6 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85),0_0_40px_-22px_rgba(255, 45, 63,0.28)]"
      >
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#ff2d3f]">
          HAVOC CINE
        </div>
        <h1 className="text-lg font-semibold">HAVOC CINE could not finish starting</h1>
        <p className="mt-2 text-sm leading-6 text-white/70">
          Your account data is still loading. Retry in a moment.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-5 rounded-lg bg-[#ff2d3f] px-4 py-2 text-sm font-semibold text-white transition-all hover:brightness-110"
        >
          Retry
        </button>
        <p className="mt-4 text-xs text-white/45">If this keeps happening, restart HAVOC CINE.</p>
      </div>
    </div>
  );
}
