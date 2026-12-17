import type { MediaType } from "./twk-enums";

/** Data can be a host URI or Base64 string. Resolve a URI through getRawData. */
export interface Media<Kind extends MediaType = MediaType> {
  type: Kind;
  mime_type: string;
  data: string;
}

/** Parameter passed to another service or native screen. Never include credentials. */
export interface OpenParameter {
  key: string;
  value: string | null;
}
