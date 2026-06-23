import { Paths } from 'expo-file-system';
import * as FileSystem from 'expo-file-system/legacy';

const MEDIA_DIR = `${Paths.document.uri}media/`;

class FileService {
  private isDirEnsured = false;

  async ensureDir() {
    if (this.isDirEnsured) return;
    
    const info = await FileSystem.getInfoAsync(MEDIA_DIR);
    if (!info.exists) {
      await FileSystem.makeDirectoryAsync(MEDIA_DIR, { intermediates: true });
    }
    this.isDirEnsured = true;
  }

  getLocalUri(id: string, extension: string): string {
    return `${MEDIA_DIR}${id}.${extension}`;
  }

  async fileExists(localUri: string): Promise<boolean> {
    const info = await FileSystem.getInfoAsync(localUri);
    return info.exists;
  }

  async downloadMedia(url: string, id: string, type: 'audio' | 'ebook' | 'gallery'|'sunnah_pdf', force: boolean = false): Promise<string | null> {
    try {
      await this.ensureDir();
      let extension = 'jpg';
      if (type === 'audio') extension = 'mp3';
      else if (type === 'ebook' || type === 'sunnah_pdf') extension = 'pdf';
      else if (type === 'gallery') extension = 'jpg';
      
      const localUri = this.getLocalUri(id, extension);

      // Check if already exists
      if (!force && await this.fileExists(localUri)) {
        console.log(`File already cached: ${id}.${extension}`);
        return localUri;
      }

      console.log(`Downloading ${type}: ${url} to ${localUri}`);
      
      const downloadRes = await FileSystem.downloadAsync(url, localUri);
      
      if (downloadRes.status === 200) {
        return downloadRes.uri;
      }
      return null;
    } catch (error) {
      console.log('Error downloading media:', error);
      return null;
    }
  }

  async deleteFile(id: string, extension: string) {
    const localUri = this.getLocalUri(id, extension);
    if (await this.fileExists(localUri)) {
      await FileSystem.deleteAsync(localUri, { idempotent: true });
    }
  }
}

export const fileService = new FileService();
