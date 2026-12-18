import {
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";
import { sectionLink } from "@/content/site";

export function parseHash() {
  const hash = window.location.hash.replace(/^#/, "");
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const pathname = window.location.pathname.startsWith(base)
    ? window.location.pathname.slice(base.length)
    : window.location.pathname;
  const raw = hash || pathname.replace(/\/+$/, "") || "/";
  const queryIndex = raw.indexOf("?");
  const rawPath = queryIndex >= 0 ? raw.slice(0, queryIndex) : raw;
  const query = queryIndex >= 0 ? raw.slice(queryIndex + 1) : "";
  const legacy = sectionLink(rawPath) as { to: string; hash?: string };
  const params = new URLSearchParams(query);
  if (legacy.hash && !params.has("s")) params.set("s", legacy.hash);
  return { path: legacy.to || "/", params };
}

export function useRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const onChange = () => setRoute(parseHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

/** Convert legacy section paths into a single page with URL-backed selection. */
export function resolve(to: string) {
  const r = sectionLink(to) as { to: string; hash?: string };
  return r.hash ? `${r.to}?s=${r.hash}` : r.to;
}

export function Link({
  to,
  children,
  ...rest
}: { to: string; children: ReactNode } & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
>) {
  return (
    <a href={`#${resolve(to)}`} {...rest}>
      {children}
    </a>
  );
}

/** Selection stored in the URL query without adding history entries. */
export function useQueryState<T extends string>(
  path: string,
  params: URLSearchParams,
  key: string,
  valid: readonly T[],
  fallback: T,
) {
  const fromUrl = params.get(key);
  const initial = (valid as readonly string[]).includes(fromUrl ?? "")
    ? (fromUrl as T)
    : fallback;
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    setValue(initial);
  }, [initial]);
  const set = (next: T) => {
    setValue(next);
    window.history.replaceState(null, "", `#${path}?${key}=${next}`);
  };
  return [value, set] as const;
}
