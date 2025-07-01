
export interface DriveConfig {
  id: string;
  client_id: string;
  client_secret: string;
  service_account_path: string;
  target_folder_id: string;
}

export interface StaticImage {
  id: string; // V0 to V400
  url: string;
  description: string;
  filename: string;
  uploadDate: string;
}

export interface StaticText {
  id: string; // T0 to T1000
  content: string;
  description: string;
  lastModified: string;
}

export interface StaticLink {
  id: string; // L0 to L500
  url: string;
  description: string;
  type: 'youtube' | 'website' | 'document' | 'other';
  thumbnail?: string;
  lastModified: string;
}

export interface UploadProgress {
  fileName: string;
  progress: number;
  status: 'uploading' | 'success' | 'error';
  error?: string;
}
