/** Narrow success before accessing result. The helper can return text or an object on failure. */
export type TwkResponse<T> =
  | { success: true; result: T }
  | { success: false; result: unknown };

export interface TwkToken {
  token: string;
}

export interface TwkDeviceInfo {
  appearance: 1 | 2 | "1" | "2";
  app_language: string;
  device_model?: string;
  os_version?: string;
}

export interface TwkPermission {
  granted: boolean;
}
