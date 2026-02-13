/**
 * Configuration options for masking operations
 */
export interface IMaskOption {
  maskChar?: string;
  startLength?: number;
  endLength?: number;
}

export type TMaskType = 'phone' | 'email' | 'account' | 'address' | 'document' | 'fullName' | 'creditCard' | 'generic' | 'ipAddress' | 'url' | 'password';
