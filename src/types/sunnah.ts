export interface SunnahItem {
  order: number;
  title: string;
  iconUrl: string;
  lastUpdated: string; // or Date if you parse it
  id: string;
  no_of_points: number;
  isActive?: boolean;
  isDeleted?: boolean;
}

export interface SunnahPointText {
  text: string;
  arabicText: string;
}

export interface SunnahPoint {
  id: string;
  sunnahId: string;
  title: string;
  type: 'pdf' | 'text' | 'audio';
  order: number;
  fileUrl: string;
  fileName: string;
  isMultiTextPoints: boolean;
  text: SunnahPointText[];
  localPath?: string;
  isActive?: boolean;
  isDeleted?: boolean;
}

export interface SunnahDetail {
  _id: string;
  title: string;
  description: string;
  iconUrl: string;
  order: number;
  points: SunnahPoint[];
  createdAt: string;
  updatedAt: string;
  lastUpdated: string;
}