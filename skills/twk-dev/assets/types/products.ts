import type { MediaType } from "./twk-enums";

/** Partner-defined wallet card and its approved attributes. */
export interface CardPayload {
  agencyId: number;
  uniqueCardId: number;
  referenceNo: string;
  expirationDate: string;
  cardAttributes: { key: string; value: string }[];
}

/** Reference to retain for future calendar changes. */
export interface CalendarResult {
  event_status: number | null;
  event_reference_number: number | null;
}

/** Picker output may point to a file URI. Avoid logging the identifying filename. */
export interface WalletFile {
  type: typeof MediaType.File;
  mime_type?: string | null;
  file_name?: string | null;
  data?: string | null;
}
