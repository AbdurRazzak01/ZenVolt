// src/lib/tron.ts

declare global {
    interface Window {
      tronWeb?: any;
      tronLink?: any;
      Buffer?: any;
      process?: any;
    }
  }
  
  export const FULLHOST = process.env.NEXT_PUBLIC_TRON_FULLHOST!;
  
  /** Ensure Buffer/process in the browser (needed by tronweb) */
  async function ensureClientPolyfills() {
    if (typeof window === "undefined") return;
    if (!window.Buffer) {
      const { Buffer } = await import("buffer");
      window.Buffer = Buffer;
    }
    if (!window.process) {
      const proc: any = await import("process");
      window.process = proc?.default ?? proc;
    }
  }
  
  /** Resolve the TronWeb constructor regardless of module format */
  async function loadTronWebCtor(): Promise<any> {
    const mod: any = await import("tronweb"); // Turbopack-friendly dynamic import
    const candidates = [
      mod,
      mod?.default,
      mod?.TronWeb,
      mod?.default?.TronWeb,
      mod?.default?.default, // some bundlers double-wrap
    ];
    for (const c of candidates) {
      if (typeof c === "function") return c;
    }
    throw new Error("Failed to resolve TronWeb constructor from module exports");
  }
  
  /** Read-only TronWeb (SSR or client fallback) */
  async function getReadOnlyTronWeb() {
    const TronWeb = await loadTronWebCtor();
    return new TronWeb({ fullHost: FULLHOST });
  }
  
  /** Prefer injected TronLink, else read-only */
  export async function getTronWeb(): Promise<any> {
    if (typeof window === "undefined") return await getReadOnlyTronWeb();
  
    await ensureClientPolyfills();
  
    if (window.tronWeb?.ready) return window.tronWeb;
  
    if (window.tronLink?.request) {
      try {
        const res = await window.tronLink.request({ method: "tron_requestAccounts" });
        if (res?.code === 200 && window.tronWeb?.ready) return window.tronWeb;
      } catch { /* ignore */ }
    }
  
    return await getReadOnlyTronWeb();
  }
  
  export async function getUserAddress(): Promise<string | null> {
    const tw = await getTronWeb();
    return tw?.defaultAddress?.base58 ?? null;
  }
  
  export async function getContract(abi: any, address: string) {
    const tw = await getTronWeb();
    return tw.contract(abi, address);
  }
  
  export function fromWei(amount: string | number, dec = 18) {
    const v = BigInt(amount.toString());
    const base = 10n ** BigInt(dec);
    const whole = v / base;
    const frac = v % base;
    const fracStr = frac.toString().padStart(dec, "0").replace(/0+$/, "");
    return fracStr ? `${whole.toString()}.${fracStr}` : whole.toString();
  }
  