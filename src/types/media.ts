export interface AudioItem {
  id: string;
  title: string;
  thumbnailUrl: string;
  order: number;
  categoryId: string;
  description: string;
  fileUrl: string;
  duration: string;
  lastUpdated: string;
  categoryName: string;
  localPath?: string;
  isFavorite?: boolean;
  isActive?: boolean;
  isDeleted?: boolean;
}

export interface AudioCategory {
  id: string;
  name: string;
  iconUrl?: string;
  lastUpdated: string;  
  audioCount?: number;
  isActive?: boolean;
  isDeleted?: boolean;
}
export interface EbookCategory {
  id: string;
  name: string;
  iconUrl?: string;
  lastUpdated: string;
  ebookCount?: number;
  isActive?: boolean;
  isDeleted?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  imageUrl: string;
  thumbnailUrl?: string;
  description: string;
  lastUpdated: string;
  localPath?: string;
  isFavorite?: boolean;
  isActive?: boolean;
  isDeleted?: boolean;
}

export interface EbookDetail {
  id: string;
  title: string;
  author?: string;
  description: string;
  thumbnailUrl: string;
  fileUrl: string;
  lastUpdated: string;
  totalPDFPages:number;
  categoryName?:string;
  categoryId?:string;
  order?:number;
  isDownloaded?:boolean;
  localPath?: string;
  isFavorite?: boolean;
  isActive?: boolean;
  isDeleted?: boolean;
}
export interface GalleryCategory {
  id: string;
  name: string;
  iconUrl?: string;
  lastUpdated: string;
  galleryCount?: number;
  isActive?: boolean;
  isDeleted?: boolean;
}
