export const API_ENDPOINTS = {
    SUNNAH: "/sunnahs",
    SUNNAH_DETAIL: (id: string) => `/sunnahs/${id}`,
    AUDIO_CATEGORIES:"/audio-categories",
    AUDIO: "/audios",
    EBOOKS: "/ebooks",
    EBOOK_CATEGORIES: "/ebook-categories",
    EBOOK_DETAIL: (id: string) => `/ebooks/${id}`,
    GALLERY_CATEGORIES:"/gallery-categories",
    GALLERY: "/gallery",
    GALLERY_DETAIL: (id: string) => `/gallery/${id}`,
    REGISTER_FCM_TOKEN: "/register-fcm-token",
    CHECK_FOR_UPDATE: "/check-update",
};
