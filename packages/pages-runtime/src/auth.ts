export interface AuthConfig {
  readonly baseUrl: string;
  readonly storage?: 'sessionStorage' | 'localStorage';
  readonly loginRedirect?: string;
}

export interface PageAuthGate {
  readonly required?: boolean;
  readonly loginPage?: string;
}

export function isPageAuthGate(value: unknown): value is PageAuthGate {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function resolveLoginPath(
  props: Readonly<Record<string, unknown>> | undefined,
  authConfig: AuthConfig | undefined,
): string | null {
  if (!isPageAuthGate(props?.auth)) return null;
  const gate = props!.auth as PageAuthGate;
  if (!gate.required) return null;
  return gate.loginPage ?? authConfig?.loginRedirect ?? null;
}
