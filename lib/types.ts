export interface TimeBlock {
  id: string;
  name: string;
  duration: number; // in minutes
  type: 'study' | 'break';
  color: string;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  blocks: TimeBlock[];
  dailyGoalMinutes: number;
}

export interface ProductivitySession {
  id: string;
  profileId: string;
  blockName: string;
  durationMinutes: number;
  completedAt: string; // ISO string
  type: 'study' | 'break';
  syncedToGoogleCalendar: boolean;
  notes?: string;
  category: string; // e.g., 'Programación', 'Estudio', 'Descanso', 'Diseño', 'Escritura'
}

export interface NotionTask {
  id: string;
  title: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  lastEdited: string;
  url?: string;
}

export interface TrelloCard {
  id: string;
  name: string;
  listName: 'Por Hacer' | 'En Proceso' | 'Terminado';
  dueDate?: string;
}

export interface IntegrationState {
  notionConnected: boolean;
  notionApiKey: string;
  notionDatabaseId: string;
  notionTasks: NotionTask[];
  
  trelloConnected: boolean;
  trelloApiKey: string;
  trelloToken: string;
  trelloCards: TrelloCard[];

  googleCalendarConnected: boolean;
  googleCalendarAccessToken: string | null;
  googleCalendarSelectedId: string;
  googleCalendarAutoSync: boolean;
}

export interface SecurityConfig {
  biometricEnabled: boolean;
  isLocked: boolean;
  passcodeHash: string; // PIN for unlocking
  encryptionEnabled: boolean; // if data is encrypted with E2EE key
  encryptionHint: string;
  biometricRegistered?: boolean;
  biometricCredentialId?: string;
  biometricCredentialName?: string;
}

export interface AccessibilityConfig {
  fontSize: 'normal' | 'large' | 'extra-large';
  highContrast: boolean;
  reducedMotion: boolean;
  screenReaderActive: boolean;
}

export interface AppState {
  profiles: UserProfile[];
  activeProfileId: string;
  sessions: ProductivitySession[];
  integrations: IntegrationState;
  security: SecurityConfig;
  accessibility: AccessibilityConfig;
  customThemeAccent?: 'indigo' | 'emerald' | 'violet' | 'rose' | 'amber' | 'blue' | 'cyan';
  customSoundType?: 'synth' | 'classic' | 'zen' | 'arcade';
  customBackgroundMode?: 'dark' | 'glass' | 'retro' | 'amoled';
  customVolume?: number;
  customMuted?: boolean;
  customAmbientSoundType?: 'none' | 'brown' | 'rain' | 'binaural';
  customAutoPlayAmbient?: boolean;
}
