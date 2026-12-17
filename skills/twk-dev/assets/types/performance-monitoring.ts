import type { MethodType } from "./twk-enums";

/** Redacted beta log. Leave serialized bodies and headers empty unless explicitly approved. */
export interface ApiLogEntry {
  url: string;
  methodType?: MethodType;
  requestBody?: string;
  requestHeaders?: string;
  requestDateTime?: string | Date;
  responseBody?: string;
  responseHeaders?: string;
  responseDateTime?: string | Date;
  responseCode: number;
}
