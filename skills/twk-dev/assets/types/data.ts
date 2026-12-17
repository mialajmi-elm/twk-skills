import type { Media } from "./interactive-procedures";
import type { Gender, MediaType } from "./twk-enums";

/**
 * Expiry dates in the calendars supplied by the host.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /user_data/id_expiry_date
 */
export interface IdExpiry {
  id_expiry_date_hijri: string;
  id_expiry_date_gregorian: string;
}

/**
 * Family and sponsor records share identity and relationship data.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /user_data/family_members
 * @endpoint /v2/user_data/family_members
 * @endpoint /user_data/sponsors
 * @endpoint /v2/user_data/sponsors
 */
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

/**
 * Localized name returned by the base helper.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /user_data/family_members
 * @endpoint /user_data/sponsors
 */
export interface Person extends RelatedPerson {
  name: string;
}

/**
 * The V2 methods return separate Arabic and English names.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /v2/user_data/family_members
 * @endpoint /v2/user_data/sponsors
 */
export interface BilingualPerson extends RelatedPerson {
  name_ar: string;
  name_en: string;
}

/**
 * Document field spelling differs between the schema example and the field notes.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /user_data/user_document_number
 * @remarks The portal describes a string. The fixture uses a number for document_type.
 */
export type DocumentNumber =
  | { documentType: string | null; documentNumber: string | null }
  | { document_type: string | number | null; document_number: string | null };

/**
 * Vehicle registration fields, including identifiers that can have leading zeroes.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /user_data/vehicles
 */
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
  /** Present in the mock, omitted from the portal example. */
  last_periodic_inspection_date?: string;
}

/**
 * Traffic record shared by both paid and unpaid lists.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /user_data/violations/unpaid
 * @endpoint /user_data/violations/paid
 */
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

/**
 * Store the primary flag separately from the bilingual display summary.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /user_data/national_address
 */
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

/**
 * Selected or reported coordinates, in degrees.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /user_data/user_location
 */
export interface LocationResult {
  location: { latitude: number; longitude: number };
}

/**
 * User or family passport. Keep the full record out of logs.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /user_data/passports
 */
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

/**
 * Health label with no published list of allowed values.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /user_data/health_status
 * @remarks Inferred from a fixture. Verify field presence in the target host.
 */
export interface HealthStatus {
  health_status: string;
}

/**
 * Nationality code and bilingual labels returned by V2.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /v2/user_data/nationality_name
 * @remarks Inferred from a fixture. Verify field presence in the target host.
 */
export interface NationalityV2 {
  nationality_code: number;
  nationality_name_ar: string;
  nationality_name_en: string;
}

/**
 * A bilingual registration record. Identifiers and dates retain their wire format.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /v2/user_data/vehicles
 * @remarks Inferred from a fixture. Verify field presence in the target host.
 */
export interface VehicleV2 {
  plate_number_ar: string;
  plate_number_en: string;
  registration_type_ar: string;
  registration_type_en: string;
  major_color_ar: string;
  major_color_en: string;
  model_ar: string;
  model_en: string;
  status_ar: string;
  status_en: string;
  model_year: string;
  identification_number: string;
  serial_number: string;
  load_capacity: string;
  weight: string;
  registration_expiry_date: string;
  registration_expiry_date_hijri: string;
  manufacturer_ar: string;
  manufacturer_en: string;
  last_periodic_inspection_date: string;
}

/**
 * Fixture only. JS 1.14 has no corresponding TWK method.
 * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
 * @endpoint /user_data/dependents
 * @remarks Inferred from a fixture. Verify field presence in the target host.
 */
export interface MockDependents {
  dependents: {
    user_id: number;
    full_name: string;
    user_photo: Media<typeof MediaType.Image>;
  }[];
}
