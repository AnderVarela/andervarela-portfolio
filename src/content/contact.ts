export const CONTACT_EMAIL = 'ander@andervarela.es';

export interface ExternalProfile {
  name: string;
  url: string;
  userName: string;
}

export const EXTERNAL_PROFILES: readonly ExternalProfile[] = [
  { name: 'LinkedIn', url: 'https://linkedin.com/in/andervarela', userName: 'andervarela' },
  { name: 'GitHub', url: 'https://github.com/AnderVarela', userName: 'AnderVarela' },
];
