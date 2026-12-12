export type UserStatus = 'ACTIVE' | 'SUSPENDED' | 'PENDING';

export interface UserProfile {
  readonly actorId: string;
  readonly displayName: string;
  readonly email: string | null;
  readonly groups: readonly string[];
  readonly tenancyId: string;
  readonly authMethod: string;
  readonly userStatus: UserStatus;
  readonly connectedProviders: readonly string[];
  readonly passkeyCount: number;
  readonly staticCredentialCount: number;
}
