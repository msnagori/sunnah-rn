// import { store } from "@/src/provider/store";
// import { clearUserData } from "@/src/store/user";
// import { AppConfig } from "@shared/config/AppConfig";
import axios, { AxiosError, AxiosHeaders, AxiosInstance, AxiosResponse } from "axios";
import { ApiConfig, commonAPIHeaders } from "./ApiConfig";
import { ApiError } from "./types";


const apiClient: AxiosInstance = axios.create({
  baseURL: ApiConfig.API_BASE_URL,
  timeout: ApiConfig.TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

/**
 * Detects if the request body is FormData in a way that works on React Native Android,
 * where `instanceof FormData` can fail due to different FormData reference in the bridge.
 */
function isFormData(data: unknown): data is FormData {
  if (!data || typeof data !== "object") return false;
  if (data instanceof FormData) return true;
  return (
    typeof (data as FormData).append === "function" &&
    (data as FormData).constructor?.name === "FormData"
  );
}

// Request Interceptor
apiClient.interceptors.request.use(
  async (config) => {
    //const token = await storage.getItem<string>(STORAGE_KEYS.ACCESS_TOKEN);
    /* const token = store.getState().user.token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } */

    // Handle FormData / upload: remove Content-Type so the client sends multipart/form-data with boundary.
    // On Android, instanceof FormData can fail, so we use a robust check (see isFormData).
    // Also strip Content-Type for upload paths in case the body is FormData but detection failed.

    const commonHeaders = await commonAPIHeaders();

    // 👉 ensure headers instance exists
    if (!config.headers) {
      config.headers = new AxiosHeaders();
    }

    // 👉 set headers safely
    Object.entries(commonHeaders).forEach(([key, value]) => {
      config.headers.set(key, value);
    });

    const isUpload =
      typeof config.url === "string" && config.url.includes("/upload");
    if (isFormData(config.data) || isUpload) {
      delete config.headers["Content-Type"];
    }

    console.log("--- API Request ---");
    console.log(`URL: ${config.baseURL}${config.url}`);
    console.log("Method:", config.method?.toUpperCase());
    console.log("Params:", config.params);
    if (isFormData(config.data)) {
      console.log("Body:", "[FormData]");
    } else {
      console.log("Body:", config.data);
    }
    console.log("-------------------");

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log("--- API Response ---");
    console.log(`URL: ${response.config.url}`);
    console.log("Status:", response.status);
    console.log("Data:", JSON.stringify(response.data));
    console.log("--------------------");
    return response;
  },
  async (error: AxiosError) => {
    const apiError: ApiError = {
      message: "An unexpected error occurred",
      status: error.response?.status,
      data: error.response?.data,
    };

    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      apiError.message = (error.response.data as any)?.message || error.message;

      if (error.response.status === 401) {
        // Handle Unauthorized (e.g., logout user)
        console.warn("Unauthorized access - potential token expiration");
        //store.dispatch(clearUserData());
      }
    } else if (error.request) {
      // The request was made but no response was received
      console.log("====================================");
      console.log(error.request);
      console.log("====================================");
      apiError.message =
        "Network Error. Please check your internet connection.";
    } else {
      // Something happened in setting up the request that triggered an Error
      apiError.message = error.message;
    }

    console.log("--- API Error ---");
    console.log(`URL: ${error.config?.url}`);
    console.log("Status:", apiError.status);
    console.log("Message:", apiError.message);
    console.log("Data:", apiError.data);
    console.log("-----------------");

    return Promise.reject(apiError);
  },
);

export default apiClient;
