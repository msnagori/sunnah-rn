import { ebookRepository } from '@/repositories/EbookRepository';
import { audioRepository } from '@/repositories/AudioRepository';
import { sunnahRepository } from '@/repositories/SunnahRepository';
import { EbookDetail, AudioItem } from '@/types/media';
import { SunnahPoint } from '@/types/sunnah';
import { updateEbookDownloadStatus } from '@/store/slices/ebookItemSlice';
import { updateAudioDownloadStatus } from '@/store/slices/audioItemSlice';
import { updateSunnahPointDownloadStatus } from '@/store/slices/sunnahDetailSlice';
import { Image } from 'expo-image';

type PreloadType = 'ebook' | 'audio' | 'sunnah_point';

interface PreloadItem {
  id: string;
  type: PreloadType;
  fileUrl: string;
  thumbnailUrl?: string;
  sunnahType?: 'pdf' | 'audio' | 'text';
}

class BackgroundPreloadService {
  private queue: PreloadItem[] = [];
  private processing: boolean = false;
  private queuedIds = new Set<string>();

  public addEbooksToQueue(ebooks: EbookDetail[]) {
    const newItems = ebooks.filter(e => !e.isDownloaded && !e.localPath && e.fileUrl && !this.queuedIds.has(e.id));
    if (newItems.length === 0) return;
    newItems.forEach(e => {
      this.queue.push({ id: e.id, type: 'ebook', fileUrl: e.fileUrl, thumbnailUrl: e.thumbnailUrl });
      this.queuedIds.add(e.id);
    });
    this.processQueue();
  }

  public addAudiosToQueue(audios: AudioItem[]) {
    const newItems = audios.filter(a => !a.localPath && a.fileUrl && !this.queuedIds.has(a.id));
    if (newItems.length === 0) return;
    newItems.forEach(a => {
      this.queue.push({ id: a.id, type: 'audio', fileUrl: a.fileUrl, thumbnailUrl: a.thumbnailUrl });
      this.queuedIds.add(a.id);
    });
    this.processQueue();
  }

  public addSunnahPointsToQueue(points: SunnahPoint[]) {
    const newItems = points.filter(p => !p.localPath && p.fileUrl && (p.type === 'pdf' || p.type === 'audio') && !this.queuedIds.has(p.id));
    if (newItems.length === 0) return;
    newItems.forEach(p => {
      this.queue.push({ id: p.id, type: 'sunnah_point', fileUrl: p.fileUrl, sunnahType: p.type });
      this.queuedIds.add(p.id);
    });
    this.processQueue();
  }

  private async processQueue() {
    if (this.processing || this.queue.length === 0) return;
    this.processing = true;

    console.log(`[BackgroundPreloadService] Started processing queue of ${this.queue.length} items`);

    while (this.queue.length > 0) {
      const item = this.queue.shift()!;
      
      try {
        if (item.thumbnailUrl) {
           Image.prefetch(item.thumbnailUrl);
        }

        let localPath: string | null = null;

        if (item.type === 'ebook') {
          localPath = await ebookRepository.downloadEbook(item.id);
          if (localPath) {
            const { store } = require('@/store');
            store.dispatch(updateEbookDownloadStatus({ id: item.id, localPath }));
          }
        } else if (item.type === 'audio') {
          localPath = await audioRepository.downloadAudio(item.id);
          if (localPath) {
            const { store } = require('@/store');
            store.dispatch(updateAudioDownloadStatus({ id: item.id, localPath }));
          }
        } else if (item.type === 'sunnah_point') {
          if (item.sunnahType === 'pdf') {
            localPath = await sunnahRepository.downloadSunnahPdf(item.id);
          } else if (item.sunnahType === 'audio') {
            localPath = await sunnahRepository.downloadSunnahAudio(item.id);
          }
          if (localPath) {
            const { store } = require('@/store');
            store.dispatch(updateSunnahPointDownloadStatus({ id: item.id, localPath }));
          }
        }
        
        if (localPath) {
          console.log(`[BackgroundPreloadService] Successfully downloaded ${item.type} for ID: ${item.id}`);
        }
      } catch (error) {
        console.warn(`[BackgroundPreloadService] Failed to download media for ID: ${item.id}`, error);
      }
      
      await new Promise(resolve => setTimeout(resolve, 500));
    }

    this.processing = false;
    this.queuedIds.clear();
    console.log(`[BackgroundPreloadService] Finished processing queue`);
  }

  public clearQueue() {
    this.queue = [];
    // We don't clear queuedIds completely if we want to avoid re-queueing the same ones later, 
    // but since they left the screen, it's fine to clear so they can be queued again if they return.
    this.queuedIds.clear();
    console.log(`[BackgroundPreloadService] Queue cleared (ongoing process will finish)`);
  }
}

export const backgroundPreloadService = new BackgroundPreloadService();
