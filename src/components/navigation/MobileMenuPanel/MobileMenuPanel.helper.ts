import { useEffect } from 'react';

import { useMobileMenuStore } from '@/stores/useMobileMenuStore';

/* A partir de este ancho las secciones caben en la cabecera y el menú no existe. */
const WIDE_HEADER_QUERY = '(width > 1200px)';

/* Si la ventana crece con el menú abierto, se cierra solo. */
export function useCloseMenuOnWideScreens(): void {
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;

    const wideHeaderQuery = window.matchMedia(WIDE_HEADER_QUERY);
    function closeMenuWhenHeaderIsWide(): void {
      if (wideHeaderQuery.matches) useMobileMenuStore.getState().closeMenu();
    }

    wideHeaderQuery.addEventListener('change', closeMenuWhenHeaderIsWide);
    return () => {
      wideHeaderQuery.removeEventListener('change', closeMenuWhenHeaderIsWide);
    };
  }, []);
}
