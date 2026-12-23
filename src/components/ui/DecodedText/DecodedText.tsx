import { useDecodedText } from './DecodedText.helper';

interface DecodedTextProps {
  label: string;
}

/*
 * Texto que se descifra, letra a letra, la primera vez que entra en pantalla. Como la animación
 * modifica el nodo de texto, quien lo usa debe estrenarlo (con una clave) si cambia la etiqueta.
 */
export function DecodedText({ label }: DecodedTextProps) {
  const textReference = useDecodedText();

  return <span ref={textReference}>{label}</span>;
}
