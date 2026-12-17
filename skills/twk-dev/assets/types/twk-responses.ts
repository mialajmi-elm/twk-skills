import type { DeviceAppearance } from "./twk-enums";

/** Narrow success before accessing result. The helper can return text or an object on failure. */
export type TwkResponse<T> =
  | { success: true; result: T }
  | { success: false; result: unknown };

/** JWT result for the registered service. Never log this value. */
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
