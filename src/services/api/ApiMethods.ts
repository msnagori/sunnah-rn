import { ApiService } from "./apiService";
import { API_ENDPOINTS } from "./endpoints";
import { ApiResponse } from "./types";

const PAGE_LIMIT = 20;

interface ImageUploadData {
  key: string;
  url: string;
  fileName: string;
  size: string;
  contentType: string;
}
interface UploadFileResponse {
  success: boolean;
  message: string;
  statusCode: number;
  data: ImageUploadData;
}

type FilePayload = FormData;
export const ApiMethods = {
    getSunnah: async (
    page: number = 1,
    search: string = "",
  ): Promise<ApiResponse> => {
    const url = `${API_ENDPOINTS.SUNNAH}?page=${page}&limit=${PAGE_LIMIT}&sortBy=order:asc&search=${search}`;

    return ApiService.get<ApiResponse>(url);
  },
  getSunnahDetail: async (
    id: string,
  ): Promise<ApiResponse> => {
    const url = API_ENDPOINTS.SUNNAH_DETAIL(id);
    return ApiService.get<ApiResponse>(url);
  },
  getAudioCategories: async (
    page: number = 1,
    search: string = "",
  ): Promise<ApiResponse> => {
    let url = `${API_ENDPOINTS.AUDIO_CATEGORIES}?page=${page}&limit=${PAGE_LIMIT}&sortBy=order:asc&search=${search}`;
    return ApiService.get<ApiResponse>(url);
  },
  getAudios: async (
    page: number = 1,
    search: string = "",
    categoryId: string = "",
  ): Promise<ApiResponse> => {
    let url = `${API_ENDPOINTS.AUDIO}?page=${page}&limit=${PAGE_LIMIT}&sortBy=order:asc&search=${search}`;
    if (categoryId) url += `&categoryId=${categoryId}`;
    return ApiService.get<ApiResponse>(url);
  },
  getEbooks: async (
    page: number = 1,
    search: string = "",
    categoryId: string = "",
  ): Promise<ApiResponse> => {
    let url = `${API_ENDPOINTS.EBOOKS}?page=${page}&limit=${PAGE_LIMIT}&sortBy=order:asc&search=${search}`;
    if (categoryId) url += `&categoryId=${categoryId}`;
    return ApiService.get<ApiResponse>(url);
  },
  getEbookCategories: async (
    page: number = 1,
    search: string = "",
  ): Promise<ApiResponse> => {
    const url = `${API_ENDPOINTS.EBOOK_CATEGORIES}?page=${page}&limit=${PAGE_LIMIT}&sortBy=order:asc&search=${search}`;
    return ApiService.get<ApiResponse>(url);
  },
  getGalleryCategories: async (
    page: number = 1,
    search: string = "",
  ): Promise<ApiResponse> => {
    let url = `${API_ENDPOINTS.GALLERY_CATEGORIES}?page=${page}&limit=${PAGE_LIMIT}&sortBy=order:asc&search=${search}`;
    return ApiService.get<ApiResponse>(url);
  },
  getGallery: async (
    page: number = 1,
    search: string = "",
    categoryId: string = "",
  ): Promise<ApiResponse> => {
    let url = `${API_ENDPOINTS.GALLERY}?page=${page}&limit=${PAGE_LIMIT}&sortBy=order:asc&search=${search}`;
    if (categoryId) url += `&categoryId=${categoryId}`;
    return ApiService.get<ApiResponse>(url);
  },
  getAudioByCategory: async (
    categoryId: string = "",
    page: number = 1,
    search: string = "",
  ): Promise<ApiResponse> => {
    const url = `${API_ENDPOINTS.AUDIO}?page=${page}&limit=${PAGE_LIMIT}&sortBy=order:asc&search=${search}&categoryId=${categoryId}`;
    return ApiService.get<ApiResponse>(url);
  },
  getEbookDetail: async (id: string): Promise<ApiResponse> => {
    const url = API_ENDPOINTS.EBOOK_DETAIL(id);
    return ApiService.get<ApiResponse>(url);
  },
  getGalleryDetail: async (id: string): Promise<ApiResponse> => {
    const url = API_ENDPOINTS.GALLERY_DETAIL(id);
    return ApiService.get<ApiResponse>(url);
  },
  registerFcmToken: async (fcmToken: string): Promise<ApiResponse> => {
    const url = API_ENDPOINTS.REGISTER_FCM_TOKEN;
    return ApiService.post<ApiResponse>(url, { fcmToken });
  },
  checkForUpdate: async (version: string): Promise<ApiResponse> => {
    const url = `${API_ENDPOINTS.CHECK_FOR_UPDATE}?version=${version}`;
    return ApiService.get<ApiResponse>(url);
  },
};
