import { useEffect, useState, useCallback } from 'react';
import type { ReactNode } from 'react';

export type RouteState = { path: string };

const listeners = new Set<(state: RouteState) => void>();
let currentPath = normalizePath(window.location.pathname);

function normalizePath(path: string): string {
  if (!path.startsWith('/')) path = '/' + path;
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path;
}

function notify() {
  const state = { path: currentPath };
  listeners.forEach((fn) => fn(state));
}

export function navigate(to: string, opts: { replace?: boolean; openRegistration?: boolean } = {}) {
  const normalized = normalizePath(to);
  if (normalized === '/get-involved' && opts.openRegistration !== false) {
    window.dispatchEvent(new CustomEvent('open-registration-panel', { detail: 'farmer-registration' }));
    return;
  }
  if (normalized === currentPath) {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    return;
  }
  currentPath = normalized;
  if (opts.replace) {
    window.history.replaceState({}, '', normalized);
  } else {
    window.history.pushState({}, '', normalized);
  }
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  notify();
}

export function useRoute(): RouteState {
  const [state, setState] = useState<RouteState>({ path: currentPath });

  useEffect(() => {
    const listener = (s: RouteState) => setState(s);
    listeners.add(listener);
    const onPop = () => {
      currentPath = normalizePath(window.location.pathname);
      notify();
    };
    window.addEventListener('popstate', onPop);
    return () => {
      listeners.delete(listener);
      window.removeEventListener('popstate', onPop);
    };
  }, []);

  return state;
}

interface LinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  activeClassName?: string;
  'aria-label'?: string;
  onClick?: () => void;
}

export function Link({ to, children, className = '', activeClassName = '', 'aria-label': ariaLabel, onClick }: LinkProps) {
  const route = useRoute();
  const isActive = route.path === normalizePath(to) || (to !== '/' && route.path.startsWith(to));

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      navigate(to);
      onClick?.();
    },
    [to, onClick]
  );

  return (
    <a
      href={to}
      onClick={handleClick}
      className={`${className} ${isActive ? activeClassName : ''}`.trim()}
      aria-label={ariaLabel}
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
    </a>
  );
}
