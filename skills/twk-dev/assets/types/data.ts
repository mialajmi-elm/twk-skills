import type { Gender } from "./twk-enums";

/** Expiry dates in the calendars supplied by the host. */
export interface IdExpiry {
  id_expiry_date_hijri: string;
  id_expiry_date_gregorian: string;
}

/** Family and sponsor records share identity and relationship data. */
interface RelatedPerson extends IdExpiry {
  national_id: number;
  gender: Gender;
  details: {
    nationality: string;
    relation: string;
    passport_number: string;
    date_of_birth: string;
    birth_city: string;
  };
}

/** Localized name returned by the base helper. */
export interface Person extends RelatedPerson {
  name: string;
}

/** The V2 methods return separate Arabic and English names. */
export interface BilingualPerson extends RelatedPerson {
  name_ar: string;
  name_en: string;
}

/** Document field spelling differs between the schema example and the field notes. */
export type DocumentNumber =
  | { documentType: string | null; documentNumber: string | null }
  | { document_type: string | null; document_number: string | null };

/** Vehicle registration fields, including identifiers that can have leading zeroes. */
export interface Vehicle {
  plate_number: string;
  registration_type: string;
  major_color: string;
  model: string;
  status: string;
  model_year: string;
  identification_number: string;
  serial_number: string;
  load_capacity: string;
  weight: string;
  registration_expiry_date: string;
  manufacturer: string;
}

/** Traffic record shared by both paid and unpaid lists. */
export interface Violation {
  manufacturer: string;
  plate_number: string;
  street_speed: string;
  total_fine_amount: string;
  vehicle_model: string;
  vehicle_speed: string;
  vehicle_type: string;
  violation_city: string;
  violation_date_time: string;
  violation_number: string;
  violation_status: string;
  violation_type: string;
}

/** Driving license fields may be absent for individual records. */
export interface DrivingLicense {
  user_national_id?: number;
  user_name_ar?: string;
  user_name_en?: string;
  user_nationality?: string;
  user_date_of_birth_gregorian?: string;
  user_date_of_birth_hijri?: string;
  license_issue_date_gregorian?: string;
  license_issue_date_hijri?: string;
  license_expire_date_gregorian?: string;
  license_expire_date_hijri?: string;
  user_blood_type?: string;
  license_type?: string;
  license_restrictions?: string;
}

/** Insurance policy identified by vehicle serial number. */
export interface VehicleInsurance {
  vehicle_serial_number: string;
  insurance_company_name: string;
  policy_cover_type_ar: string;
  policy_cover_type_en: string;
  policy_status_ar: string;
  policy_status_en: string;
  main_policy_number: string;
  sub_policy_number: string;
  policy_issue_date: string;
  policy_start_date: string;
  policy_expire_date: string;
  insurance_company_address: string;
  insurance_company_phone: string;
}

/** Store the primary flag separately from the bilingual display summary. */
export interface NationalAddress {
  is_primary_address: boolean;
  details: {
    additional_no: string;
    building_no: string;
    city: string;
    district_name: string;
    section_type: string;
    short_address: string;
    street_name: string;
    zip_code: string;
  };
  summary: {
    address_counter: string;
    section_type: string;
    address_en: string;
    address_ar: string;
    latitude: number;
    longitude: number;
  };
}

/** Selected or reported coordinates, in degrees. */
export interface LocationResult {
  location: { latitude: number; longitude: number };
}

/** User or family passport. Keep the full record out of logs. */
export interface Passport {
  passport_type_code: number;
  issue_country_code: number;
  nationality_code: number;
  gender_code: Gender;
  national_id: number;
  name_ar: string;
  name_en: string;
  passport_number: string;
  birth_date: string;
  passport_type_ar: string;
  passport_type_en: string;
  issue_date: string;
  issue_country_ar: string;
  issue_country_en: string;
  expiry_date: string;
  nationality_ar: string;
  nationality_en: string;
  gender_ar: string;
  gender_en: string;
}
