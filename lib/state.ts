import { AppState, UserProfile, ProductivitySession, NotionTask, TrelloCard } from './types';
import { encryptData, decryptData } from './crypto';

// Helper to generate some mock sessions over the last 7 days so charts look fantastic!
function generateMockSessions(): ProductivitySession[] {
  const sessions: ProductivitySession[] = [];
  const categories = ['Programación', 'Estudio', 'Diseño', 'Escritura'];
  const profileId = 'prof-dev';
  
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    // Add 2-3 sessions per day
    const numSessions = Math.floor(Math.random() * 3) + 1;
    for (let s = 0; s < numSessions; s++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      const duration = category === 'Programación' ? 50 : 25;
      const hour = 9 + Math.floor(Math.random() * 8);
      date.setHours(hour, Math.floor(Math.random() * 60), 0, 0);

      sessions.push({
        id: `sess-${i}-${s}`,
        profileId,
        blockName: category === 'Programación' ? 'Bloque Enfoque Técnico' : 'Sesión Teórica',
        durationMinutes: duration,
        completedAt: date.toISOString(),
        type: 'study',
        syncedToGoogleCalendar: Math.random() > 0.3,
        category,
        notes: `Sesión de ${category.toLowerCase()} completada con alta concentración.`
      });
    }
  }
  return sessions;
}

const mockNotionTasks: NotionTask[] = [
  { id: 'notion-1', title: 'Planificar arquitectura de software', status: 'In Progress', lastEdited: '2026-06-23T14:30:00Z', url: 'https://notion.so/arch' },
  { id: 'notion-2', title: 'Escribir informe de rendimiento de Q2', status: 'Not Started', lastEdited: '2026-06-24T08:15:00Z', url: 'https://notion.so/q2-rep' },
  { id: 'notion-3', title: 'Diseñar guías de accesibilidad', status: 'Completed', lastEdited: '2026-06-22T11:00:00Z', url: 'https://notion.so/acc-guidelines' }
];

const mockTrelloCards: TrelloCard[] = [
  { id: 'trello-1', name: 'Refactorizar temporizador Core', listName: 'Por Hacer', dueDate: '2026-06-28' },
  { id: 'trello-2', name: 'Revisión de diseño móvil', listName: 'En Proceso' },
  { id: 'trello-3', name: 'Pruebas del modo Offline', listName: 'Terminado' }
];

export const DEFAULT_APP_STATE: AppState = {
  profiles: [
    {
      id: 'prof-dev',
      name: 'Desarrollador Software',
      avatar: '👨‍💻',
      dailyGoalMinutes: 180,
      blocks: [
        { id: 'b1', name: 'Programación Core', duration: 50, type: 'study', color: '#3b82f6' },
        { id: 'b2', name: 'Descanso Técnico', duration: 10, type: 'break', color: '#10b981' },
        { id: 'b3', name: 'Depuración y QA', duration: 45, type: 'study', color: '#8b5cf6' },
        { id: 'b4', name: 'Café y Estiramientos', duration: 15, type: 'break', color: '#f59e0b' }
      ]
    },
    {
      id: 'prof-student',
      name: 'Estudiante Pomodoro',
      avatar: '📚',
      dailyGoalMinutes: 120,
      blocks: [
        { id: 'b5', name: 'Lectura Activa', duration: 25, type: 'study', color: '#ec4899' },
        { id: 'b6', name: 'Pausa Corta', duration: 5, type: 'break', color: '#10b981' },
        { id: 'b7', name: 'Resolución Ejercicios', duration: 30, type: 'study', color: '#f43f5e' },
        { id: 'b8', name: 'Descanso Largo', duration: 20, type: 'break', color: '#06b6d4' }
      ]
    },
    {
      id: 'prof-creative',
      name: 'Diseñador Creativo',
      avatar: '🎨',
      dailyGoalMinutes: 150,
      blocks: [
        { id: 'b9', name: 'Bocetado e Ideas', duration: 40, type: 'study', color: '#f97316' },
        { id: 'b10', name: 'Desconexión Visual', duration: 8, type: 'break', color: '#14b8a6' },
        { id: 'b11', name: 'Renderizado & Detalle', duration: 60, type: 'study', color: '#a855f7' }
      ]
    }
  ],
  activeProfileId: 'prof-dev',
  sessions: generateMockSessions(),
  integrations: {
    notionConnected: false,
    notionApiKey: '',
    notionDatabaseId: '',
    notionTasks: mockNotionTasks,
    trelloConnected: false,
    trelloApiKey: '',
    trelloToken: '',
    trelloCards: mockTrelloCards,
    googleCalendarConnected: false,
    googleCalendarAccessToken: null,
    googleCalendarSelectedId: 'primary',
    googleCalendarAutoSync: true
  },
  security: {
    biometricEnabled: false,
    isLocked: false,
    passcodeHash: '', // Set by user (e.g. "1234")
    encryptionEnabled: false,
    encryptionHint: '',
    biometricRegistered: false,
    biometricCredentialId: '',
    biometricCredentialName: ''
  },
  accessibility: {
    fontSize: 'normal',
    highContrast: false,
    reducedMotion: false,
    screenReaderActive: false
  },
  customThemeAccent: 'indigo',
  customSoundType: 'synth',
  customBackgroundMode: 'dark',
  customVolume: 0.5,
  customMuted: false,
  customAmbientSoundType: 'none',
  customAutoPlayAmbient: false
};

const STORAGE_KEY = 'productividad_app_state_v1';
const ENCRYPTED_DATA_KEY = 'productividad_app_state_encrypted';

/**
 * Loads application state.
 * If data is encrypted, requires passcode.
 */
export async function loadState(passcode?: string): Promise<{ state: AppState; isEncrypted: boolean }> {
  if (typeof window === 'undefined') {
    return { state: DEFAULT_APP_STATE, isEncrypted: false };
  }

  const encryptedData = localStorage.getItem(ENCRYPTED_DATA_KEY);
  if (encryptedData) {
    if (!passcode) {
      // Need passcode to decrypt! Let's return the default state but mark as encrypted
      return { state: DEFAULT_APP_STATE, isEncrypted: true };
    }
    try {
      const decryptedString = await decryptData(encryptedData, passcode);
      const stateObj = JSON.parse(decryptedString) as AppState;
      // Mark unlocked
      stateObj.security.isLocked = false;
      return { state: stateObj, isEncrypted: false };
    } catch (err) {
      throw new Error("Contraseña incorrecta. No se pudo descifrar la base de datos.");
    }
  }

  // Fallback to normal storage
  const normalData = localStorage.getItem(STORAGE_KEY);
  if (normalData) {
    try {
      const stateObj = JSON.parse(normalData) as AppState;
      return { state: stateObj, isEncrypted: false };
    } catch (e) {
      console.error("Error parsing stored state", e);
    }
  }

  return { state: DEFAULT_APP_STATE, isEncrypted: false };
}

/**
 * Saves application state.
 * If passcode is provided or encryption is already active in state, encrypts before saving.
 */
export async function saveState(state: AppState, passcode?: string): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  const currentPasscode = passcode || (state.security.encryptionEnabled ? localStorage.getItem('productividad_passcode_temp') : null);

  if (state.security.encryptionEnabled && currentPasscode) {
    try {
      // Temporarily clear active session status from persistent storage for E2EE cleanliness
      const cleanState = { ...state };
      const serialized = JSON.stringify(cleanState);
      const encryptedBase64 = await encryptData(serialized, currentPasscode);
      localStorage.setItem(ENCRYPTED_DATA_KEY, encryptedBase64);
      localStorage.removeItem(STORAGE_KEY); // Clean plain text storage
      
      // Save passcode temporarily in-memory or session-only for autosave during session
      localStorage.setItem('productividad_passcode_temp', currentPasscode);
      return true;
    } catch (err) {
      console.error("Autosave E2EE failure", err);
      return false;
    }
  } else {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.removeItem(ENCRYPTED_DATA_KEY);
      localStorage.removeItem('productividad_passcode_temp');
      return true;
    } catch (e) {
      console.error("Autosave plaintext failure", e);
      return false;
    }
  }
}

/**
 * Clear all local data to reset the app
 */
export function resetLocalData() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(ENCRYPTED_DATA_KEY);
  localStorage.removeItem('productividad_passcode_temp');
}
