import type { TwkCall, TwkDeviceInfo, TwkPermission, TwkToken, EmptyResult } from "./twk-responses";
import type {
  Gender, BloodType, MaritalStatus, MediaType, ShareMimeType, ShareStatus, UrlType, LogType, MethodType,
  CalendarEventRecurringType, CalendarEventReminderType, CalendarEventReminderBeforeType, WalletPickerType
} from "./twk-enums";
import type {
  IdExpiry, Person, BilingualPerson, DocumentNumber, Vehicle, Violation, DrivingLicense,
  VehicleInsurance, NationalAddress, LocationResult, Passport, HealthStatus, NationalityV2, VehicleV2
} from "./data";
import type { Media, OpenParameter } from "./interactive-procedures";
import type { LivenessConfiguration, LivenessImage, PassportScan } from "./supported-technologies";
import type { CardPayload, CalendarResult, WalletFile } from "./products";

/** V2 methods shipped by JS 1.14. Results differ from their base counterparts. */
export interface TwkV2 {
  /**
   * Read both Arabic and English names. Permission: Full Name.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/user_data/full_name
   */
  getUserFullName(): TwkCall<{ full_name_ar: string; full_name_en: string }>;
  /**
   * List family members with bilingual names. Supply both ages and gender together for a filtered query. Permission: Family Members.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/user_data/family_members
   */
  getUserFamilyMembers(minAge?: number, maxAge?: number, gender?: Gender): TwkCall<{ family_members: BilingualPerson[] }>;
  /**
   * List sponsors with bilingual names. Supply both ages and gender together for a filtered query. Permission: Sponsors.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/user_data/sponsors
   */
  getUserSponsors(minAge?: number, maxAge?: number, gender?: Gender): TwkCall<{ sponsors: BilingualPerson[] }>;
  /**
   * Request a V2 session JWT for the registered service. Permission: Generate Access Token.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/authenticate/generatetoken
   */
  generateToken(): TwkCall<TwkToken>;
  /**
   * Read the nationality code and both localized names. Inferred from mock data. Verify permission and host behavior.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/user_data/nationality_name
   */
  getUserNationality(): TwkCall<NationalityV2>;
  /**
   * Read bilingual vehicle registrations and inspection dates. Inferred from mock data. Verify permission and host behavior.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/user_data/vehicles
   */
  getUserVehicles(): TwkCall<{ vehicles: VehicleV2[] }>;
}

/** The JS 1.14 reference surface. Probe the installed host before invoking a capability. */
export interface TwkHelper {
  /** Installed script version, independent of host permission grants. */
  readonly version?: string;
  /** Optional version-specific namespace. */
  V2?: Partial<TwkV2>;

  /**
   * Read the user’s occupation. Permission: Occupation.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/occupation
   */
  getUserOccupation(): TwkCall<{ occupation: string }>;
  /**
   * Read the degree description. Permission: Degree Name.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/degree_type
   */
  getUserDegreeType(): TwkCall<{ degree_type: string }>;
  /**
   * Request the registered service JWT. Keep it in memory. Permission: Generate Access Token.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /authenticate/generatetoken
   */
  generateToken(): TwkCall<TwkToken>;
  /**
   * Request biometric authentication and inspect authorized.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /authenticate/biometric
   */
  authenticateBiometric(): TwkCall<{ authorized: boolean }>;
  /**
   * Read the birth date in host format. Permission: Birth Date.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/birth_date
   */
  getUserBirthDate(): TwkCall<{ birth_date: string }>;
  /**
   * Read the localized full name. Permission: Full Name.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/full_name
   */
  getUserFullName(): TwkCall<{ full_name: string }>;
  /**
   * Read the user classification code. Permission: User Type.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/user_type
   */
  getUserType(): TwkCall<{ user_type: number }>;
  /**
   * Read the host identifier for display, never for authorization.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/user_id
   */
  getUserId(): TwkCall<{ user_id: number }>;
  /**
   * Read ID expiry in both calendars. Permission: ID Number.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/id_expiry_date
   */
  getUserIdExpiryDate(): TwkCall<IdExpiry & { user_id: number }>;
  /**
   * Read the profile gender code. Permission: Gender.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/gender
   */
  getUserGender(): TwkCall<{ gender: Gender }>;
  /**
   * Read the localized nationality. Permission: Nationality.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/nationality_name
   */
  getUserNationality(): TwkCall<{ nationality_name: string }>;
  /** Read the profile image reference. Permission: Photo. */
  getUserProfilePhoto(): TwkCall<Media<typeof MediaType.Image>>;
  /**
   * Read the nationality ISO code. Permission: Nationality ISO.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/nationality_iso
   */
  getUserNationalityISO(): TwkCall<{ nationality_iso: string }>;
  /**
   * Read residency type and bilingual descriptions. Permission: UserIqamaType.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/iqama_type
   */
  getUserIqamaType(): TwkCall<{ id_type: number; id_type_description_ar: string; id_type_description_en: string }>;
  /**
   * Read the bilingual birth city. Permission: UserBirthCity.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/user_birth_city
   */
  getUserBirthCity(): TwkCall<{ birth_city_ar: string; birth_city_en: string }>;
  /**
   * Read document identity fields and check field spelling. Permission: UserDocumentNumber.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/user_document_number
   */
  getUserDocumentNumber(): TwkCall<DocumentNumber>;
  /** Read the plain profile photo. Permission: UserProfilePhoto. */
  getPlainUserProfilePhoto(): TwkCall<Media<typeof MediaType.Image>>;
  /**
   * Read the numeric blood group. Permission: Blood Type.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/blood_type
   */
  getUserBloodType(): TwkCall<{ blood_type: BloodType }>;
  /**
   * Read marital status. Known labels are non-exhaustive. Permission: Marital Status.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/marital_status
   */
  getUserMaritalStatus(): TwkCall<{ marital_status: MaritalStatus | (string & {}) }>;
  /**
   * List family members. Supply both ages and gender together for a filtered query. Permission: Family Members.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/family_members
   */
  getUserFamilyMembers(minAge?: number, maxAge?: number, gender?: Gender): TwkCall<{ family_members: Person[] }>;
  /**
   * List sponsors. Supply both ages and gender together for a filtered query. Permission: Sponsors.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/sponsors
   */
  getUserSponsors(minAge?: number, maxAge?: number, gender?: Gender): TwkCall<{ sponsors: Person[] }>;
  /** Request an image by national identifier. Verify access before use. */
  getImage(nationalId: string): TwkCall<Media<typeof MediaType.Image>>;
  /** Request an image by national identifier. Verify access before use. */
  getPlainImage(nationalId: string): TwkCall<Media<typeof MediaType.Image>>;
  /**
   * Read registered vehicles. Permission: Vehicles.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/vehicles
   */
  getUserVehicles(): TwkCall<{ vehicles: Vehicle[] }>;
  /**
   * Read unpaid traffic violations. Permission: Violations.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/violations/unpaid
   */
  getUserUnPaidViolations(): TwkCall<{ violations: Violation[] }>;
  /**
   * Read paid traffic violations. Permission: Violations.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/violations/paid
   */
  getUserPaidViolations(): TwkCall<{ violations: Violation[] }>;
  /** Read available driving license records. Permission: DrivingLicenses. */
  getUserDrivingLicenses(): TwkCall<{ driving_licenses: DrivingLicense[] }>;
  /** Look up insurance by serial number. The helper constructs the request object. Permission: UserVehicleInsurance. */
  getUserVehicleInsurance(vehicleSerialNumber: string): TwkCall<VehicleInsurance>;
  /**
   * Read the address list and primary flags. Permission: National Address.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/national_address
   */
  getUserNationalAddress(): TwkCall<{ national_addresses: NationalAddress[] }>;
  /**
   * Read the current location with user consent. Permission: Location.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/user_location
   */
  getUserLocation(): TwkCall<LocationResult>;
  /** Read device settings including host appearance. Permission: Device Specifications. */
  getDeviceInfo(): TwkCall<TwkDeviceInfo>;
  /**
   * Read the account email. Permission: UserEmail.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/email
   */
  getUserEmail(): TwkCall<{ email: string }>;
  /**
   * Read the phone number with its dialing prefix. Permission: Phone Number.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/mobile_number
   */
  getUserMobileNumber(): TwkCall<{ mobile_number: string }>;
  /**
   * Read user and family passport records. Permission: UserPassports.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/passports
   */
  getUserPassports(): TwkCall<{ user_passports: Passport[]; family_members_passports: Passport[] }>;
  /** Select a file and obtain the host reference. Permission: File. */
  getFileId(): TwkCall<Media<typeof MediaType.File>>;
  /** Select multiple image items. Even a single selection uses an array. Permission: Gallery. */
  getGalleryMulti(): TwkCall<Media<typeof MediaType.Image>[]>;
  /** Select multiple video items. Even a single selection uses an array. Permission: Gallery. */
  getGalleryMultiVideo(): TwkCall<Media<typeof MediaType.Video>[]>;
  /** Select one image item. Even a single selection uses an array. Permission: Gallery. */
  getGallerySingle(): TwkCall<Media<typeof MediaType.Image>[]>;
  /** Select one video item. Even a single selection uses an array. Permission: Gallery. */
  getGallerySingleVideo(): TwkCall<Media<typeof MediaType.Video>[]>;
  /** Ask to share the current screen. No payload is specified. */
  shareScreenShot(): TwkCall<EmptyResult | "" | null>;
  /** Share Base64 content under the given filename and MIME type. */
  share(fileName: string, content: string, mimeType: ShareMimeType | `image/${string}` | `text/${string}`): TwkCall<{ status: ShareStatus }>;
  /** Capture a photo after camera authorization. Permission: CameraAccess. */
  getCameraPhoto(): TwkCall<Media<typeof MediaType.Image>>;
  /** Capture a video after camera authorization. Permission: CameraAccess. */
  getCameraVideo(): TwkCall<Media<typeof MediaType.Video>>;
  /** Navigate to a registered service with non-sensitive parameters. Permission: OpenService. */
  openService(serviceId: number, openParams: OpenParameter[]): TwkCall<"">;
  /** Select and resolve file content as Base64. Permission: File. */
  getFileBase64(): TwkCall<Media<typeof MediaType.File>>;
  /** Request camera access. Denial is a valid decision. */
  askCameraPermission(): TwkCall<TwkPermission>;
  /** Request gallery access. Denial is a valid decision. */
  askGalleryPermission(): TwkCall<TwkPermission>;
  /** Request push notification access. Denial is a valid decision. */
  askPushNotificationPermission(): TwkCall<TwkPermission>;
  /** Request user location access. Denial is a valid decision. */
  askUserLocationPermission(): TwkCall<TwkPermission>;
  /** Request user precise location access. Denial is a valid decision. */
  askUserPreciseLocationPermission(): TwkCall<TwkPermission>;
  /** Open a host screen. The current host may ignore the supplied parameters. */
  openScreen(screenType: string, openParams: OpenParameter[]): TwkCall<"">;
  /** Open an approved destination. Verify mail and telephone codes on device first. */
  openUrl(url: string, urlType: UrlType): TwkCall<EmptyResult>;
  /** Resolve a selected file reference into Base64 data. */
  getRawData(file: string): TwkCall<Media<typeof MediaType.File>>;
  /** Check liveness using camera. Permission: livenessCheckCamera. */
  livenessCheckCamera(configurations?: LivenessConfiguration[]): TwkCall<LivenessImage>;
  /** Check liveness using image from gallery. Permission: livenessCheckImageFromGallery. */
  livenessCheckImageFromGallery(configurations?: LivenessConfiguration[]): TwkCall<LivenessImage>;
  /** Check liveness using image from files. Permission: livenessCheckImageFromFiles. */
  livenessCheckImageFromFiles(configurations?: LivenessConfiguration[]): TwkCall<LivenessImage>;
  /** Scan a QR code. Treat the decoded text as untrusted. Permission: Scanning Code. */
  scanCode(): TwkCall<{ value: string }>;
  /** Scan passport MRZ lines with an optional timeout in seconds. Permission: openPassportMRZScannerCamera. */
  openPassportMRZScannerCamera(scanTimeoutIntervalInSeconds?: number): TwkCall<PassportScan>;
  /** Select coordinates with an optional initial center. Permission: openMapPicker. */
  openMapPicker(initialLatitude?: number | null, initialLongitude?: number | null): TwkCall<LocationResult>;
  /** Record a sanitized beta event. Exclude credentials and personal data. */
  generalLog(eventName: string, logType: LogType, logMessage: string): TwkCall<EmptyResult>;
  /** Record a sanitized beta request. Use serialized headers and a nonzero response status. */
  apiLog(
    url: string,
    methodType: MethodType | undefined,
    requestBody: string | undefined,
    requestHeaders: string | undefined,
    requestDateTime: string | Date | undefined,
    responseBody: string | undefined,
    responseHeaders: string | undefined,
    responseDateTime: string | Date | undefined,
    responseCode: number
  ): TwkCall<EmptyResult>;
  /** Submit a card using the partner-defined action code. Permission: Add Card. */
  postCard(actionType: number, payload: CardPayload): TwkCall<{ twkId: string; code: string }>;
  /** Add a wallet document by reference and category. Supply Base64 content without the data URL prefix. Permission: AddDocument. */
  addDocument(
    documentName: string,
    documentContent: string,
    referenceNumber: string,
    categoryId: number
  ): TwkCall<EmptyResult>;
  /** Update a wallet document by reference and category. Supply Base64 content without the data URL prefix. Permission: UpdateDocument. */
  updateDocument(
    documentName: string,
    documentContent: string,
    referenceNumber: string,
    categoryId: number
  ): TwkCall<EmptyResult>;
  /** Delete a wallet document by reference and category. Permission: DeleteDocument. */
  deleteDocument(referenceNumber: string, categoryId: number): TwkCall<EmptyResult>;
  /** Create a calendar event. Retain its reference for later changes. Permission: addCalendarEvent. */
  addCalendarEvent(
    eventTitle: string,
    eventStartDateTime: string | Date,
    eventEndDateTime: string | Date,
    eventRecurringType: CalendarEventRecurringType,
    eventReminderType: CalendarEventReminderType,
    eventReminderBeforeType: CalendarEventReminderBeforeType,
    eventLocationLatitude: number | null,
    eventLocationLongitude: number | null,
    eventQr: string | null,
    eventDescription: string
  ): TwkCall<CalendarResult>;
  /** Select a wallet item. Empty categories allow all. Documents mode is reserved. Permission: WalletPicker. */
  openWalletPicker(categoryIds?: number[], pickerType?: WalletPickerType): TwkCall<WalletFile>;
  /** Update the referenced calendar event in place. Permission: CalendarEvent. */
  updateCalendarEvent(
    eventReferenceNumber: number,
    eventTitle: string,
    eventStartDateTime: string | Date,
    eventEndDateTime: string | Date,
    eventRecurringType: CalendarEventRecurringType,
    eventReminderType: CalendarEventReminderType,
    eventReminderBeforeType: CalendarEventReminderBeforeType,
    eventLocationLatitude: number | null,
    eventLocationLongitude: number | null,
    eventQr: string | null,
    eventDescription: string
  ): TwkCall<CalendarResult>;
  /** Delete an existing calendar event by reference. Success fields are unspecified. Permission: CalendarEvent. */
  deleteCalendarEvent(eventReferenceNumber: number): TwkCall<Record<string, unknown>>;
  /** Configure trusted return pages synchronously. No settlement is confirmed. */
  setPaymentConfiguration(
    callbackSuccessUrlList: string[],
    callbackFailureUrlList: string[],
    successPageName: string,
    failurePageName: string
  ): void;
  /** Record a confirmed positive amount and ISO 4217 currency for analytics only. */
  sendPaymentData(paymentAmount: number, currencyCode: string): TwkCall<EmptyResult>;
  /**
   * Read the health status label. Inferred from mock data. Verify permission and host behavior.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/health_status
   */
  getUserHealthStatus(): TwkCall<HealthStatus>;
  /** Read disability type. Verify permission and narrow undocumented fields before use. */
  getUserDisabilityType(): TwkCall<Record<string, unknown>>;
  /** Install the global error handler. Inspect its data exposure before opting in. */
  logConsolErrors(): void;
  /** Install network instrumentation. Review its handling of sensitive data first. */
  startApiIntercept(): void;
}

declare global {
  interface Window {
    /** Older helper releases and test doubles can expose fewer operations. */
    TWK?: Partial<TwkHelper>;
  }
}
