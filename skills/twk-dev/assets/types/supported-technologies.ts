import type { LivenessCheckConfigurationType as Key } from "./twk-enums";

type Keys = typeof Key;
type Flag = Keys[Extract<keyof Keys, `${string}Enabled` | "IsFemale">];
type PhotoTypes = Keys["AllowedPhotoTypes"];

/** Pair a configuration code with the value type consumed by helper 1.14. */
export type LivenessConfiguration =
  | { configurationType: Flag; configurationValue: boolean }
  | { configurationType: PhotoTypes; configurationValue: string }
  | { configurationType: Exclude<Key, Flag | PhotoTypes>; configurationValue: number };

/** Successful camera liveness capture. Never log the image or filename. */
export interface LivenessImage {
  file_name: string;
  data: string;
  mime_type: string;
}

/** Passport scan. The two MRZ lines and compact dates retain their original encoding. */
export interface PassportScan {
  gender: string;
  raw_mrz: [string, string];
  document_type: string;
  date_of_birth: string;
  nationality: string;
  expiration_date: string;
  personal_number: string;
  issuing_country: string;
  last_name: string;
  name: string;
  passport_number: string;
}
