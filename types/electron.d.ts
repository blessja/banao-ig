// types/electron.d.ts
// Create this file in your Next.js project root or in a types folder

interface CheatingEvent {
  type: string;
  timestamp: Date;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  action: string;
  message: string;
  keyCombo?: string;
}

interface SecurityAlert {
  type: string;
  timestamp: Date;
  detectedApps: string[];
  severity: string;
  examActive: boolean;
  action: string;
}

interface SystemInfo {
  platform: string;
  version: string;
  electronVersion: string;
  isMonitoringActive: boolean;
  examStatus: 'active' | 'inactive';
  examStartTime: Date | null;
  timestamp: Date;
}

interface MonitoringStatus {
  isActive: boolean;
  interval: number;
  lastCheck: Date;
  detectedApps: string[];
}

interface PermissionStatus {
  contentProtection: boolean;
  fullscreen: boolean;
  minimized: boolean;
  focused: boolean;
}

interface EnvironmentValidation {
  isValid: boolean;
  issues: string[];
  recommendations: string[];
}

// NEW: Exit request interface
interface ExitRequest {
  type: string;
  timestamp: string;
  severity: string;
  message: string;
  keyCombo: string;
  requiresConfirmation: boolean;
}

// NEW: Exit response interface
interface ExitResponse {
  success: boolean;
  message: string;
}

interface ElectronAPI {
  // Security/Monitoring related
  onCheatingDetected: (callback: (payload: CheatingEvent) => void) => void;

  // Fullscreen security event listeners
  onFullscreenExitAttempt?: (callback: (data: any) => void) => void;
  onSecurityViolation?: (callback: (data: any) => void) => void;

  // NEW: Exit confirmation system
  onExitConfirmationRequest?: (callback: (data: ExitRequest) => void) => void;
  confirmExitFullscreen?: () => Promise<ExitResponse>;
  cancelExitFullscreen?: () => Promise<ExitResponse>;

  // Test function for debugging
  triggerTestEvent?: () => any;

  // Send messages from website to Electron
  sendToElectron: (channel: string, data: any) => void;

  // Request data from Electron (with response)
  invoke: (channel: string, data?: any) => Promise<any>;

  // Listen for system events
  onSystemEvent: (callback: (event: string, data: any) => void) => void;

  // Remove listeners (cleanup)
  removeAllListeners: (channel: string) => void;
  onWindowFocusChanged?: (callback: (data: { focused: boolean }) => void) => void;
}

// Extend the global Window interface
declare global {
  interface Window {
    electronAPI?: ElectronAPI; // Made optional with ?
    proctor?: {
      onCheatingDetected: (callback: (payload: CheatingEvent) => void) => void;
    };
    
    // NEW: Backup handlers for executeJavaScript
    reportSecurityViolation?: (data: any) => void;
    handleExitConfirmationRequest?: (data: ExitRequest) => void;
  }
}

// Export types for use in components
export type {
  CheatingEvent,
  SecurityAlert,
  SystemInfo,
  MonitoringStatus,
  PermissionStatus,
  EnvironmentValidation,
  ElectronAPI,
  ExitRequest,
  ExitResponse
};