import type { DeviceAppearance } from "./twk-enums";

/** A reported API failure, a helper validation error, or an unstructured error body. */
export type TwkFailure = string | {
  code?: number | string;
  status?: number | string;
  error?: string;
  granted?: false;
  [field: string]: unknown;
};

/** A successful action with no returned fields. */
export type EmptyResult = Record<string, never>;

/** A helper promise that may resolve with a platform failure. */
export type TwkCall<T> = Promise<TwkResponse<T>>;

/** Narrow success before accessing result. The helper can return text or an object on failure. */
export type TwkResponse<T> =
  | { success: true; result: T }
  | { success: false; result: TwkFailure };

/**
 * JWT result for the registered service. Never log this value.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /authenticate/generatetoken
 * @endpoint /v2/authenticate/generatetoken
 */
export interface TwkToken {
  token: string;
}

/** Raw device preferences. The bridge may encode appearance as text. */
export interface TwkDeviceInfo {
  appearance: DeviceAppearance | `${DeviceAppearance}`;
  app_language: string;
  device_model?: string;
  os_version?: string;
}

/** Device info with a numeric display mode after service validation. */
export interface DeviceInfo extends TwkDeviceInfo {
  appearance: DeviceAppearance;
}

/** A resolved device permission decision, including denial. */
export interface TwkPermission {
  granted: boolean;
}
