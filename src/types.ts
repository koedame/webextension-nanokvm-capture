export interface Translations {
  recording: string;
  download: string;
  interrupted: string;
  interruptedSaved: string;
  error: {
    browserNotSupported: string;
    startFailed: string;
    noVideo: string;
    generic: string;
  };
}

export interface VideoRecorderState {
  mediaRecorder: MediaRecorder | null;
  recordedChunks: Blob[];
  isRecording: boolean;
  stopRequested: boolean;
  recordingStartTime: number | null;
  recordingTimer: number | null;
}
