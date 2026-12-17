import { DeviceAppearance, TwkErrorReason } from "./types/twk-enums";
import type { TwkHelper, TwkV2 } from "./types/twk";
import type { LivenessImage } from "./types/supported-technologies";
import type { DeviceInfo, TwkResponse, TwkToken } from "./types/twk-responses";
import type { ApiLogEntry } from "./types/performance-monitoring";
import type { PaymentConfiguration } from "./types/payments";

/** Sanitized service failure. Only the platform code is retained for diagnosis. */
export class TwkError extends Error {
  /** Distinguish a missing method, rejection, platform failure and invalid data. */
  constructor(readonly reason: TwkErrorReason, readonly code?: string | number) {
    super("TWK call " + reason);
  }
}

type Host = () => Partial<TwkHelper> | undefined;

function method<T extends object, K extends keyof T>(host: Partial<T> | undefined, key: K): T[K] {
  const fn = host?.[key];
  if (typeof fn !== "function") throw new TwkError(TwkErrorReason.Unavailable);
  return fn.bind(host);
}

function sync(run: () => void): void {
  try {
    run();
  } catch (error) {
    if (error instanceof TwkError) throw error;
    throw new TwkError(TwkErrorReason.Rejected);
  }
}

async function read<T>(call: () => Promise<TwkResponse<T>>, allowEmpty = false): Promise<T> {
  let reply: TwkResponse<T>;
  try {
    reply = await call();
  } catch (error) {
    if (error instanceof TwkError) throw error;
    throw new TwkError(TwkErrorReason.Rejected);
  }
  if (reply?.success === false) {
    const code = typeof reply.result === "object" ? reply.result?.code : undefined;
    throw new TwkError(TwkErrorReason.Failed,
      typeof code === "number" || (typeof code === "string" && /^\d+$/.test(code)) ? code : undefined);
  }
  if (reply?.success !== true || (!allowEmpty && reply.result == null)) {
    throw new TwkError(TwkErrorReason.Malformed);
  }
  return reply.result;
}

async function readLiveness(call: () => Promise<TwkResponse<LivenessImage>>): Promise<LivenessImage> {
  const result = await read(call);
  // Some hosts return a permission denial with HTTP 200.
  if (typeof result === "object" && "granted" in result && result.granted === false) {
    throw new TwkError(TwkErrorReason.Failed);
  }
  if (typeof result.file_name !== "string" || typeof result.data !== "string" ||
      typeof result.mime_type !== "string") throw new TwkError(TwkErrorReason.Malformed);
  return result;
}

function tokenOf(data: TwkToken): string {
  if (typeof data.token !== "string" || !data.token.trim()) throw new TwkError(TwkErrorReason.Malformed);
  return data.token;
}

/** Version-specific operations. No implicit fallback to base methods. */
export class TwkV2Service {
  /** Supply a lazy host resolver for dependency injection or tests. */
  constructor(private readonly resolveHost: Host) {}

  private get<K extends keyof TwkV2>(key: K) {
    return method<TwkV2, K>(this.resolveHost()?.V2, key);
  }

  /**
   * Read both Arabic and English names. Permission: Full Name.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/user_data/full_name
   */
  getUserFullName() {
    return read(() => this.get("getUserFullName")());
  }

  /**
   * List family members with bilingual names. Supply both ages and gender together for a filtered query. Permission: Family Members.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/user_data/family_members
   */
  getUserFamilyMembers(...args: Parameters<TwkV2["getUserFamilyMembers"]>) {
    return read(() => this.get("getUserFamilyMembers")(...args));
  }

  /**
   * List sponsors with bilingual names. Supply both ages and gender together for a filtered query. Permission: Sponsors.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/user_data/sponsors
   */
  getUserSponsors(...args: Parameters<TwkV2["getUserSponsors"]>) {
    return read(() => this.get("getUserSponsors")(...args));
  }

  /**
   * Request a V2 session JWT for the registered service. Permission: Generate Access Token. Returns the JWT string.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/authenticate/generatetoken
   */
  async generateToken() {
    return tokenOf(await read(() => this.get("generateToken")()));
  }

  /**
   * Read the nationality code and both localized names. Inferred from mock data. Verify permission and host behavior.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/user_data/nationality_name
   */
  getUserNationality() {
    return read(() => this.get("getUserNationality")());
  }

  /**
   * Read bilingual vehicle registrations and inspection dates. Inferred from mock data. Verify permission and host behavior.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /v2/user_data/vehicles
   */
  getUserVehicles() {
    return read(() => this.get("getUserVehicles")());
  }
}
/** Resolves the host per call and unwraps successful replies. Failures raise TwkError. */
export class TwkService {
  /** Access V2 explicitly when the installed helper supports it. */
  readonly V2: TwkV2Service;

  /** Supply a lazy host resolver for dependency injection or tests. */
  constructor(private readonly resolveHost: Host =
    () => typeof window === "undefined" ? undefined : window.TWK) {
    this.V2 = new TwkV2Service(resolveHost);
  }

  private get<K extends keyof TwkHelper>(key: K) {
    return method<TwkHelper, K>(this.resolveHost(), key);
  }

  /**
   * Read the user’s occupation. Permission: Occupation.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/occupation
   */
  getUserOccupation() {
    return read(() => this.get("getUserOccupation")());
  }

  /**
   * Read the degree description. Permission: Degree Name.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/degree_type
   */
  getUserDegreeType() {
    return read(() => this.get("getUserDegreeType")());
  }

  /**
   * Request the registered service JWT. Keep it in memory. Permission: Generate Access Token. Returns the JWT string.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /authenticate/generatetoken
   */
  async generateToken() {
    return tokenOf(await read(() => this.get("generateToken")()));
  }

  /**
   * Request biometric authentication and inspect authorized.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /authenticate/biometric
   */
  authenticateBiometric() {
    return read(() => this.get("authenticateBiometric")());
  }

  /**
   * Read the birth date in host format. Permission: Birth Date.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/birth_date
   */
  getUserBirthDate() {
    return read(() => this.get("getUserBirthDate")());
  }

  /**
   * Read the localized full name. Permission: Full Name.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/full_name
   */
  getUserFullName() {
    return read(() => this.get("getUserFullName")());
  }

  /**
   * Read the user classification code. Permission: User Type.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/user_type
   */
  getUserType() {
    return read(() => this.get("getUserType")());
  }

  /**
   * Read the host identifier for display, never for authorization.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/user_id
   */
  getUserId() {
    return read(() => this.get("getUserId")());
  }

  /**
   * Read ID expiry in both calendars. Permission: ID Number.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/id_expiry_date
   */
  getUserIdExpiryDate() {
    return read(() => this.get("getUserIdExpiryDate")());
  }

  /**
   * Read the profile gender code. Permission: Gender.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/gender
   */
  getUserGender() {
    return read(() => this.get("getUserGender")());
  }

  /**
   * Read the localized nationality. Permission: Nationality.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/nationality_name
   */
  getUserNationality() {
    return read(() => this.get("getUserNationality")());
  }

  /** Read the profile image reference. Permission: Photo. */
  getUserProfilePhoto() {
    return read(() => this.get("getUserProfilePhoto")());
  }

  /**
   * Read the nationality ISO code. Permission: Nationality ISO.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/nationality_iso
   */
  getUserNationalityISO() {
    return read(() => this.get("getUserNationalityISO")());
  }

  /**
   * Read residency type and bilingual descriptions. Permission: UserIqamaType.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/iqama_type
   */
  getUserIqamaType() {
    return read(() => this.get("getUserIqamaType")());
  }

  /**
   * Read the bilingual birth city. Permission: UserBirthCity.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/user_birth_city
   */
  getUserBirthCity() {
    return read(() => this.get("getUserBirthCity")());
  }

  /**
   * Read document identity fields and check field spelling. Permission: UserDocumentNumber.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/user_document_number
   */
  getUserDocumentNumber() {
    return read(() => this.get("getUserDocumentNumber")());
  }

  /** Read the plain profile photo. Permission: UserProfilePhoto. */
  getPlainUserProfilePhoto() {
    return read(() => this.get("getPlainUserProfilePhoto")());
  }

  /**
   * Read the numeric blood group. Permission: Blood Type.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/blood_type
   */
  getUserBloodType() {
    return read(() => this.get("getUserBloodType")());
  }

  /**
   * Read marital status. Known labels are non-exhaustive. Permission: Marital Status.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/marital_status
   */
  getUserMaritalStatus() {
    return read(() => this.get("getUserMaritalStatus")());
  }

  /**
   * List family members. Supply both ages and gender together for a filtered query. Permission: Family Members.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/family_members
   */
  getUserFamilyMembers(...args: Parameters<TwkHelper["getUserFamilyMembers"]>) {
    return read(() => this.get("getUserFamilyMembers")(...args));
  }

  /**
   * List sponsors. Supply both ages and gender together for a filtered query. Permission: Sponsors.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/sponsors
   */
  getUserSponsors(...args: Parameters<TwkHelper["getUserSponsors"]>) {
    return read(() => this.get("getUserSponsors")(...args));
  }

  /** Request an image by national identifier. Verify access before use. */
  getImage(...args: Parameters<TwkHelper["getImage"]>) {
    return read(() => this.get("getImage")(...args));
  }

  /** Request an image by national identifier. Verify access before use. */
  getPlainImage(...args: Parameters<TwkHelper["getPlainImage"]>) {
    return read(() => this.get("getPlainImage")(...args));
  }

  /**
   * Read registered vehicles. Permission: Vehicles.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/vehicles
   */
  getUserVehicles() {
    return read(() => this.get("getUserVehicles")());
  }

  /**
   * Read unpaid traffic violations. Permission: Violations.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/violations/unpaid
   */
  getUserUnPaidViolations() {
    return read(() => this.get("getUserUnPaidViolations")());
  }

  /**
   * Read paid traffic violations. Permission: Violations.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/violations/paid
   */
  getUserPaidViolations() {
    return read(() => this.get("getUserPaidViolations")());
  }

  /** Read available driving license records. Permission: DrivingLicenses. */
  getUserDrivingLicenses() {
    return read(() => this.get("getUserDrivingLicenses")());
  }

  /** Look up insurance by serial number. The helper constructs the request object. Permission: UserVehicleInsurance. */
  getUserVehicleInsurance(...args: Parameters<TwkHelper["getUserVehicleInsurance"]>) {
    return read(() => this.get("getUserVehicleInsurance")(...args));
  }

  /**
   * Read the address list and primary flags. Permission: National Address.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/national_address
   */
  getUserNationalAddress() {
    return read(() => this.get("getUserNationalAddress")());
  }

  /**
   * Read the current location with user consent. Permission: Location.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/user_location
   */
  getUserLocation() {
    return read(() => this.get("getUserLocation")());
  }

  /** Read device settings including host appearance. Permission: Device Specifications. Returns device info with numeric DeviceAppearance. */
  async getDeviceInfo(): Promise<DeviceInfo> {
    const data = await read(() => this.get("getDeviceInfo")());
    const appearance = Object.values(DeviceAppearance).find(
      value => data.appearance === value || data.appearance === String(value)
    );
    if (appearance === undefined || typeof data.app_language !== "string" ||
        (data.device_model !== undefined && typeof data.device_model !== "string") ||
        (data.os_version !== undefined && typeof data.os_version !== "string")) {
      throw new TwkError(TwkErrorReason.Malformed);
    }
    return { ...data, appearance };
  }

  /**
   * Read the account email. Permission: UserEmail.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/email
   */
  getUserEmail() {
    return read(() => this.get("getUserEmail")());
  }

  /**
   * Read the phone number with its dialing prefix. Permission: Phone Number.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/mobile_number
   */
  getUserMobileNumber() {
    return read(() => this.get("getUserMobileNumber")());
  }

  /**
   * Read user and family passport records. Permission: UserPassports.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/passports
   */
  getUserPassports() {
    return read(() => this.get("getUserPassports")());
  }

  /** Select a file and obtain the host reference. Permission: File. */
  getFileId() {
    return read(() => this.get("getFileId")());
  }

  /** Select multiple image items. Even a single selection uses an array. Permission: Gallery. */
  getGalleryMulti() {
    return read(() => this.get("getGalleryMulti")());
  }

  /** Select multiple video items. Even a single selection uses an array. Permission: Gallery. */
  getGalleryMultiVideo() {
    return read(() => this.get("getGalleryMultiVideo")());
  }

  /** Select one image item. Even a single selection uses an array. Permission: Gallery. */
  getGallerySingle() {
    return read(() => this.get("getGallerySingle")());
  }

  /** Select one video item. Even a single selection uses an array. Permission: Gallery. */
  getGallerySingleVideo() {
    return read(() => this.get("getGallerySingleVideo")());
  }

  /** Ask to share the current screen. No payload is specified. */
  shareScreenShot() {
    return read(() => this.get("shareScreenShot")(), true);
  }

  /** Share Base64 content under the given filename and MIME type. */
  share(...args: Parameters<TwkHelper["share"]>) {
    return read(() => this.get("share")(...args));
  }

  /** Capture a photo after camera authorization. Permission: CameraAccess. */
  getCameraPhoto() {
    return read(() => this.get("getCameraPhoto")());
  }

  /** Capture a video after camera authorization. Permission: CameraAccess. */
  getCameraVideo() {
    return read(() => this.get("getCameraVideo")());
  }

  /** Navigate to a registered service with non-sensitive parameters. Permission: OpenService. Returns empty success string. */
  openService(...args: Parameters<TwkHelper["openService"]>) {
    return read(() => this.get("openService")(...args));
  }

  /** Select and resolve file content as Base64. Permission: File. */
  getFileBase64() {
    return read(() => this.get("getFileBase64")());
  }

  /** Request camera access. Denial is a valid decision. */
  async askCameraPermission() {
    const data = await read(() => this.get("askCameraPermission")());
    if (typeof data.granted !== "boolean") throw new TwkError(TwkErrorReason.Malformed);
    return data;
  }

  /** Request gallery access. Denial is a valid decision. */
  async askGalleryPermission() {
    const data = await read(() => this.get("askGalleryPermission")());
    if (typeof data.granted !== "boolean") throw new TwkError(TwkErrorReason.Malformed);
    return data;
  }

  /** Request push notification access. Denial is a valid decision. */
  async askPushNotificationPermission() {
    const data = await read(() => this.get("askPushNotificationPermission")());
    if (typeof data.granted !== "boolean") throw new TwkError(TwkErrorReason.Malformed);
    return data;
  }

  /** Request user location access. Denial is a valid decision. */
  async askUserLocationPermission() {
    const data = await read(() => this.get("askUserLocationPermission")());
    if (typeof data.granted !== "boolean") throw new TwkError(TwkErrorReason.Malformed);
    return data;
  }

  /** Request user precise location access. Denial is a valid decision. */
  async askUserPreciseLocationPermission() {
    const data = await read(() => this.get("askUserPreciseLocationPermission")());
    if (typeof data.granted !== "boolean") throw new TwkError(TwkErrorReason.Malformed);
    return data;
  }

  /** Open a host screen. The current host may ignore the supplied parameters. Returns empty success string. */
  openScreen(...args: Parameters<TwkHelper["openScreen"]>) {
    return read(() => this.get("openScreen")(...args));
  }

  /** Open an approved destination. Verify mail and telephone codes on device first. Returns empty acknowledgment. */
  openUrl(...args: Parameters<TwkHelper["openUrl"]>) {
    return read(() => this.get("openUrl")(...args));
  }

  /** Resolve a selected file reference into Base64 data. */
  getRawData(...args: Parameters<TwkHelper["getRawData"]>) {
    return read(() => this.get("getRawData")(...args));
  }

  /** Check liveness using camera. Permission: livenessCheckCamera. */
  livenessCheckCamera(...args: Parameters<TwkHelper["livenessCheckCamera"]>) {
    return readLiveness(() => this.get("livenessCheckCamera")(...args));
  }

  /** Check liveness using image from gallery. Permission: livenessCheckImageFromGallery. */
  livenessCheckImageFromGallery(...args: Parameters<TwkHelper["livenessCheckImageFromGallery"]>) {
    return readLiveness(() => this.get("livenessCheckImageFromGallery")(...args));
  }

  /** Check liveness using image from files. Permission: livenessCheckImageFromFiles. */
  livenessCheckImageFromFiles(...args: Parameters<TwkHelper["livenessCheckImageFromFiles"]>) {
    return readLiveness(() => this.get("livenessCheckImageFromFiles")(...args));
  }

  /** Scan a QR code. Treat the decoded text as untrusted. Permission: Scanning Code. */
  scanCode() {
    return read(() => this.get("scanCode")());
  }

  /** Scan passport MRZ lines with an optional timeout in seconds. Permission: openPassportMRZScannerCamera. */
  openPassportMRZScannerCamera(...args: Parameters<TwkHelper["openPassportMRZScannerCamera"]>) {
    return read(() => this.get("openPassportMRZScannerCamera")(...args));
  }

  /** Select coordinates with an optional initial center. Permission: openMapPicker. */
  openMapPicker(...args: Parameters<TwkHelper["openMapPicker"]>) {
    return read(() => this.get("openMapPicker")(...args));
  }

  /** Record a sanitized beta event. Exclude credentials and personal data. Returns empty acknowledgment. */
  generalLog(...args: Parameters<TwkHelper["generalLog"]>) {
    return read(() => this.get("generalLog")(...args));
  }

  /** Record a sanitized beta request. Use serialized headers and a nonzero response status. Returns empty acknowledgment. */
  apiLog(...args: Parameters<TwkHelper["apiLog"]>) {
    return read(() => this.get("apiLog")(...args));
  }

  /** Submit a card using the partner-defined action code. Permission: Add Card. */
  postCard(...args: Parameters<TwkHelper["postCard"]>) {
    return read(() => this.get("postCard")(...args));
  }

  /** Add a wallet document by reference and category. Supply Base64 content without the data URL prefix. Permission: AddDocument. Returns empty acknowledgment. */
  addDocument(...args: Parameters<TwkHelper["addDocument"]>) {
    return read(() => this.get("addDocument")(...args));
  }

  /** Update a wallet document by reference and category. Supply Base64 content without the data URL prefix. Permission: UpdateDocument. Returns empty acknowledgment. */
  updateDocument(...args: Parameters<TwkHelper["updateDocument"]>) {
    return read(() => this.get("updateDocument")(...args));
  }

  /** Delete a wallet document by reference and category. Permission: DeleteDocument. Returns empty acknowledgment. */
  deleteDocument(...args: Parameters<TwkHelper["deleteDocument"]>) {
    return read(() => this.get("deleteDocument")(...args));
  }

  /** Create a calendar event. Retain its reference for later changes. Permission: addCalendarEvent. */
  addCalendarEvent(...args: Parameters<TwkHelper["addCalendarEvent"]>) {
    return read(() => this.get("addCalendarEvent")(...args));
  }

  /** Select a wallet item. Empty categories allow all. Documents mode is reserved. Permission: WalletPicker. */
  openWalletPicker(...args: Parameters<TwkHelper["openWalletPicker"]>) {
    return read(() => this.get("openWalletPicker")(...args));
  }

  /** Update the referenced calendar event in place. Permission: CalendarEvent. */
  updateCalendarEvent(...args: Parameters<TwkHelper["updateCalendarEvent"]>) {
    return read(() => this.get("updateCalendarEvent")(...args));
  }

  /** Delete an existing calendar event by reference. Success fields are unspecified. Permission: CalendarEvent. Returns opaque fields requiring host-specific validation. */
  deleteCalendarEvent(...args: Parameters<TwkHelper["deleteCalendarEvent"]>) {
    return read(() => this.get("deleteCalendarEvent")(...args));
  }

  /** Configure trusted return pages synchronously. No settlement is confirmed. Returns no result. */
  setPaymentConfiguration(...args: Parameters<TwkHelper["setPaymentConfiguration"]>) {
    sync(() => this.get("setPaymentConfiguration")(...args));
  }

  /** Record a confirmed positive amount and ISO 4217 currency for analytics only. Returns empty acknowledgment. */
  sendPaymentData(...args: Parameters<TwkHelper["sendPaymentData"]>) {
    return read(() => this.get("sendPaymentData")(...args));
  }

  /**
   * Read the health status label. Inferred from mock data. Verify permission and host behavior.
   * @source {@link https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json | Tawakkalna Mock Profile}
   * @endpoint /user_data/health_status
   */
  getUserHealthStatus() {
    return read(() => this.get("getUserHealthStatus")());
  }

  /** Read disability type. Verify permission and narrow undocumented fields before use. Returns opaque fields requiring host-specific validation. */
  getUserDisabilityType() {
    return read(() => this.get("getUserDisabilityType")());
  }

  /** Install the global error handler. Inspect its data exposure before opting in. Returns no result. */
  logConsolErrors() {
    sync(() => this.get("logConsolErrors")());
  }

  /** Install network instrumentation. Review its handling of sensitive data first. Returns no result. */
  startApiIntercept() {
    sync(() => this.get("startApiIntercept")());
  }

  /** Return the user's camera decision as a boolean, including false for denial. */
  async requestCameraPermission(): Promise<boolean> {
    return (await this.askCameraPermission()).granted;
  }

  /** Forward a sanitized beta entry in the helper's positional order. */
  logRequest(entry: ApiLogEntry) {
    return this.apiLog(entry.url, entry.methodType, entry.requestBody, entry.requestHeaders,
      entry.requestDateTime, entry.responseBody, entry.responseHeaders, entry.responseDateTime, entry.responseCode);
  }

  /** Configure the installed wrapper with a named set of approved return routes. */
  configurePayment(config: PaymentConfiguration): void {
    this.setPaymentConfiguration(config.callbackSuccessUrlList, config.callbackFailureUrlList,
      config.successPageName, config.failurePageName);
  }
}
