import { Button } from '@/components/ui/Button/Button';
import { CONTACT_EMAIL } from '@/content/contact';
import { useTranslation } from '@/i18n/useTranslation';

import { useClipboardCopy } from './CopyEmailButton.helper';

export function CopyEmailButton() {
  const translation = useTranslation();
  const { isCopied, copyToClipboard } = useClipboardCopy(CONTACT_EMAIL);

  // El propio botón confirma la copia, y la región viva hace que también se oiga.
  return (
    <div aria-live="polite">
      <Button
        label={isCopied ? translation.contact.emailCopied : translation.contact.copyEmail}
        onClick={copyToClipboard}
      />
    </div>
  );
}
