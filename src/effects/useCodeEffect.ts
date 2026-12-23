import { useEffect, useRef, type RefObject } from 'react';

import { supportsCodeEffects } from './canvas.helper';
import type { CodeEffect } from './codeEffect.types';

/*
 * Monta un efecto de canvas en un elemento y lo destruye al desmontarlo o cuando cambia la
 * función que lo crea, que por eso debe ser estable. Si devuelve null, no hay efecto.
 */
export function useCodeEffect<Host extends HTMLElement>(
  createEffect: (host: Host) => CodeEffect | null,
): RefObject<Host | null> {
  const hostReference = useRef<Host>(null);

  useEffect(() => {
    const host = hostReference.current;
    if (!host || !supportsCodeEffects()) return undefined;

    const effect = createEffect(host);
    return () => {
      effect?.destroy();
    };
  }, [createEffect]);

  return hostReference;
}
