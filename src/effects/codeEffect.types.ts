/* Un dibujo en canvas que vive dentro de un elemento de la página hasta que se destruye. */
export interface CodeEffect {
  destroy: () => void;
}
