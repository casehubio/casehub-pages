export type TriggerType = 'VOICE' | 'EVENT' | 'SCHEDULE' | 'MANUAL';
export type PlaybookStatus = 'idle' | 'active' | 'completed';

export interface PlaybookCatalogEntry {
  name: string;
  displayName: string;
  description: string;
  category: string;
  triggerType: TriggerType;
  voiceCommands: string[];
  labels: string[];
  path: string;
  status?: PlaybookStatus;
  estimated?: string;
  hero?: { title: string; subtitle?: string; icon?: string };
}
