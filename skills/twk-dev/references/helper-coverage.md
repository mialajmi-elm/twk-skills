# TWK helper coverage

Checked 2026-12-17 against the [portal](https://devportal.tawakkalna.sa/embedded-services/), the [published JS 1.14 file](https://devportal.tawakkalna.sa/media/sgmogof3/twkhelper.js) and a JS 1.7 specimen. The six tables list 74 entries. The helper exposes seven additional methods, including V2 token generation documented on the base token page. All 81 have declarations in [twk.d.ts](../assets/types/twk.d.ts) and matching [service methods](../assets/twk-service.ts). Names are relative to TWK and TwkService respectively.

The table reports argument counts including optional arguments, success payloads before service normalization, portal permission or environment when identified, and observed script presence. A dash means no specific permission was established. It does not waive authorization. The versions are observations, not minimum host guarantees. JS 1.7 also exposed V2.startApiIntercept, absent in 1.14. Keep that legacy declaration local to builds that ship it.

## Mock profile audit

Checked all 35 entries in the [official profile](https://devportal.tawakkalna.sa/media/hlylfjqk/mock_profile102.json) on 2026-12-17. SHA-256 of the audited JSON (UTF-8) is `3AADF9BA0851603B3BC88F796C5D9E04E39EEC4C76DA81E74A0E798D0A4CF776`. Endpoint paths below have a leading slash for comparison. Only the mock `return` object is compared with the success payload. See [how to rerun the check](type-definitions.md#check-the-official-mock-profile).

Of 34 helper matches, 29 fit the existing types and five needed changes. The dependents sample has no matching public method in JS 1.14. The fixture has no entries for getUserDisabilityType or deleteCalendarEvent, so their result fields remain unknown.

| Normalized endpoint | Helper | Observation |
| --- | --- | --- |
| `/user_data/user_type` | `TWK.getUserType` | Matched |
| `/user_data/marital_status` | `TWK.getUserMaritalStatus` | Matched |
| `/user_data/user_birth_city` | `TWK.getUserBirthCity` | Matched |
| `/user_data/health_status` | `TWK.getUserHealthStatus` | Inferred string label. Possible values unspecified. |
| `/user_data/user_id` | `TWK.getUserId` | Matched |
| `/user_data/id_expiry_date` | `TWK.getUserIdExpiryDate` | Matched |
| `/user_data/iqama_type` | `TWK.getUserIqamaType` | Matched |
| `/user_data/user_document_number` | `TWK.getUserDocumentNumber` | Allowed numeric document_type alongside documented strings. |
| `/user_data/full_name` | `TWK.getUserFullName` | Matched |
| `/v2/user_data/full_name` | `TWK.V2.getUserFullName` | Matched |
| `/user_data/blood_type` | `TWK.getUserBloodType` | Matched |
| `/user_data/degree_type` | `TWK.getUserDegreeType` | Matched |
| `/user_data/user_location` | `TWK.getUserLocation` | Matched |
| `/user_data/national_address` | `TWK.getUserNationalAddress` | Matched |
| `/user_data/nationality_name` | `TWK.getUserNationality` | Matched |
| `/v2/user_data/nationality_name` | `TWK.V2.getUserNationality` | Inferred numeric code and bilingual names. |
| `/user_data/nationality_iso` | `TWK.getUserNationalityISO` | Matched |
| `/user_data/occupation` | `TWK.getUserOccupation` | Matched |
| `/user_data/mobile_number` | `TWK.getUserMobileNumber` | Matched |
| `/user_data/birth_date` | `TWK.getUserBirthDate` | Matched |
| `/user_data/dependents` | — | MockDependents describes the sample only. |
| `/user_data/gender` | `TWK.getUserGender` | Matched |
| `/authenticate/biometric` | `TWK.authenticateBiometric` | Matched |
| `/authenticate/generatetoken` | `TWK.generateToken` | Matched |
| `/v2/authenticate/generatetoken` | `TWK.V2.generateToken` | Matched |
| `/user_data/violations/unpaid` | `TWK.getUserUnPaidViolations` | Matched |
| `/user_data/violations/paid` | `TWK.getUserPaidViolations` | Matched |
| `/user_data/vehicles` | `TWK.getUserVehicles` | Added optional last_periodic_inspection_date. |
| `/v2/user_data/vehicles` | `TWK.V2.getUserVehicles` | Inferred bilingual registration fields, dates and identifiers. |
| `/user_data/family_members` | `TWK.getUserFamilyMembers` | Matched |
| `/v2/user_data/family_members` | `TWK.V2.getUserFamilyMembers` | Matched |
| `/user_data/sponsors` | `TWK.getUserSponsors` | Matched |
| `/v2/user_data/sponsors` | `TWK.V2.getUserSponsors` | Matched |
| `/user_data/passports` | `TWK.getUserPassports` | Matched |
| `/user_data/email` | `TWK.getUserEmail` | Matched |

## Contract differences

- The service unwraps successful results. Both token calls return a string. Device info always uses numeric DeviceAppearance. Permission queries retain the granted flag. requestCameraPermission returns it directly.
- The portal's openUrl table uses MailTo 2 and Tel 3. The 1.14 constants use Tel 2 and MailTo 3 and add DeepLink 4. Compare PortalUrlType and UrlType and confirm the destination on the target host. Never switch schemes automatically.
- Pass the serial string directly to getUserVehicleInsurance. JS 1.14 constructs the request object. For setPaymentConfiguration, use the helper's four arguments when present. The portal illustrates the underlying JSON interface. In either case verify the payment separately.
- Family and sponsor methods accept age and gender filters in the helper. The portal shows unfiltered calls. Test V2 on device, especially the unfiltered path. The wallet documents-only mode is reserved.
- Undocumented fields remain opaque. Verify them before use. A method name in the script does not establish permission to use it. Never enable global logging or interception as part of initialization.

## Data

| Method | Args | Success payload | Permission or environment | Observed JS |
| --- | ---: | --- | --- | --- |
| [`getUserOccupation`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserOccupation%28%29) | 0 | `{ occupation: string }` | Occupation | 1.7, 1.14 |
| [`getUserDegreeType`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserDegreeType%28%29) | 0 | `{ degree_type: string }` | Degree Name | 1.7, 1.14 |
| [`generateToken`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.generateToken%28%29) | 0 | `TwkToken` | Generate Access Token | 1.7, 1.14 |
| [`authenticateBiometric`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.authenticateBiometric%28%29) | 0 | `{ authorized: boolean }` | — | 1.7, 1.14 |
| [`getUserBirthDate`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserBirthDate%28%29) | 0 | `{ birth_date: string }` | Birth Date | 1.7, 1.14 |
| [`getUserFullName`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserFullName%28%29) | 0 | `{ full_name: string }` | Full Name | 1.7, 1.14 |
| [`V2.getUserFullName`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.V2.getUserFullName%28%29) | 0 | `{ full_name_ar: string; full_name_en: string }` | Full Name | 1.7, 1.14 |
| [`getUserType`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserType%28%29) | 0 | `{ user_type: number }` | User Type | 1.7, 1.14 |
| [`getUserId`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserId%28%29) | 0 | `{ user_id: number }` | — | 1.7, 1.14 |
| [`getUserIdExpiryDate`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserIdExpiryDate%28%29) | 0 | `IdExpiry & { user_id: number }` | ID Number | 1.7, 1.14 |
| [`getUserGender`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserGender%28%29) | 0 | `{ gender: Gender }` | Gender | 1.7, 1.14 |
| [`getUserNationality`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserNationality%28%29) | 0 | `{ nationality_name: string }` | Nationality | 1.7, 1.14 |
| [`getUserProfilePhoto`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserProfilePhoto%28%29) | 0 | `Media<typeof MediaType.Image>` | Photo | 1.7, 1.14 |
| [`getUserNationalityISO`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserNationalityISO%28%29) | 0 | `{ nationality_iso: string }` | Nationality ISO | 1.7, 1.14 |
| [`getUserIqamaType`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserIqamaType%28%29) | 0 | `{ id_type: number; id_type_description_ar: string; id_type_description_en: string }` | UserIqamaType | 1.14 |
| [`getUserBirthCity`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserBirthCity%28%29) | 0 | `{ birth_city_ar: string; birth_city_en: string }` | UserBirthCity | 1.14 |
| [`getUserDocumentNumber`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserDocumentNumber%28%29) | 0 | `DocumentNumber` | UserDocumentNumber | 1.14 |
| [`getPlainUserProfilePhoto`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getPlainUserProfilePhoto%28%29) | 0 | `Media<typeof MediaType.Image>` | UserProfilePhoto | 1.14 |
| [`getUserBloodType`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserBloodType%28%29) | 0 | `{ blood_type: BloodType }` | Blood Type | 1.7, 1.14 |
| [`getUserMaritalStatus`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserMaritalStatus%28%29) | 0 | `{ marital_status: MaritalStatus \| (string & {}) }` | Marital Status | 1.7, 1.14 |
| [`getUserFamilyMembers`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserFamilyMembers%28%29) | 3 | `{ family_members: Person[] }` | Family Members | 1.7, 1.14 |
| [`V2.getUserFamilyMembers`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.V2.getUserFamilyMembers%28%29) | 3 | `{ family_members: BilingualPerson[] }` | Family Members | 1.7, 1.14 |
| [`getUserSponsors`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserSponsors%28%29) | 3 | `{ sponsors: Person[] }` | Sponsors | 1.7, 1.14 |
| [`V2.getUserSponsors`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.V2.getUserSponsors%28%29) | 3 | `{ sponsors: BilingualPerson[] }` | Sponsors | 1.7, 1.14 |
| [`getImage`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getImage%28%29) | 1 | `Media<typeof MediaType.Image>` | — | 1.7, 1.14 |
| [`getPlainImage`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getPlainImage%28%29) | 1 | `Media<typeof MediaType.Image>` | — | 1.14 |
| [`getUserVehicles`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserVehicles%28%29) | 0 | `{ vehicles: Vehicle[] }` | Vehicles | 1.7, 1.14 |
| [`getUserUnPaidViolations`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserUnPaidViolations%28%29) | 0 | `{ violations: Violation[] }` | Violations | 1.7, 1.14 |
| [`getUserPaidViolations`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserPaidViolations%28%29) | 0 | `{ violations: Violation[] }` | Violations | 1.7, 1.14 |
| [`getUserDrivingLicenses`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserDrivingLicenses%28%29) | 0 | `{ driving_licenses: DrivingLicense[] }` | DrivingLicenses | 1.14 |
| [`getUserVehicleInsurance`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserVehicleInsurance%28%29) | 1 | `VehicleInsurance` | UserVehicleInsurance | 1.14 |
| [`getUserNationalAddress`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserNationalAddress%28%29) | 0 | `{ national_addresses: NationalAddress[] }` | National Address | 1.7, 1.14 |
| [`getUserLocation`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserLocation%28%29) | 0 | `LocationResult` | Location | 1.7, 1.14 |
| [`getDeviceInfo`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getDeviceInfo%28%29) | 0 | `TwkDeviceInfo` | Device Specifications | 1.7, 1.14 |
| [`getUserEmail`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserEmail%28%29) | 0 | `{ email: string }` | UserEmail | 1.14 |
| [`getUserMobileNumber`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserMobileNumber%28%29) | 0 | `{ mobile_number: string }` | Phone Number | 1.7, 1.14 |
| [`getUserPassports`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getUserPassports%28%29) | 0 | `{ user_passports: Passport[]; family_members_passports: Passport[] }` | UserPassports | 1.7, 1.14 |

## Interactive procedures

| Method | Args | Success payload | Permission or environment | Observed JS |
| --- | ---: | --- | --- | --- |
| [`getFileId`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.getFileId%28%29) | 0 | `Media<typeof MediaType.File>` | File | 1.7, 1.14 |
| [`getGalleryMulti`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.getGalleryMulti%28%29) | 0 | `Media<typeof MediaType.Image>[]` | Gallery | 1.7, 1.14 |
| [`getGalleryMultiVideo`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.getGalleryMultiVideo%28%29) | 0 | `Media<typeof MediaType.Video>[]` | Gallery | 1.7, 1.14 |
| [`getGallerySingle`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.getGallerySingle%28%29) | 0 | `Media<typeof MediaType.Image>[]` | Gallery | 1.7, 1.14 |
| [`getGallerySingleVideo`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.getGallerySingleVideo%28%29) | 0 | `Media<typeof MediaType.Video>[]` | Gallery | 1.7, 1.14 |
| [`shareScreenShot`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.shareScreenShot%28%29) | 0 | `EmptyResult \| "" \| null` | — | 1.7, 1.14 |
| [`share`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.share%28%29) | 3 | `{ status: ShareStatus }` | — | 1.7, 1.14 |
| [`getCameraPhoto`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.getCameraPhoto%28%29) | 0 | `Media<typeof MediaType.Image>` | CameraAccess | 1.7, 1.14 |
| [`getCameraVideo`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.getCameraVideo%28%29) | 0 | `Media<typeof MediaType.Video>` | CameraAccess | 1.7, 1.14 |
| [`openService`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.openService%28%29) | 2 | `""` | OpenService | 1.7, 1.14 |
| [`getFileBase64`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.getFileBase64%28%29) | 0 | `Media<typeof MediaType.File>` | File | 1.7, 1.14 |
| [`askCameraPermission`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.askCameraPermission%28%29) | 0 | `TwkPermission` | Device | 1.7, 1.14 |
| [`askGalleryPermission`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.askGalleryPermission%28%29) | 0 | `TwkPermission` | Device | 1.7, 1.14 |
| [`askPushNotificationPermission`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.askPushNotificationPermission%28%29) | 0 | `TwkPermission` | Device | 1.7, 1.14 |
| [`askUserLocationPermission`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.askUserLocationPermission%28%29) | 0 | `TwkPermission` | Device | 1.7, 1.14 |
| [`askUserPreciseLocationPermission`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.askUserPreciseLocationPermission%28%29) | 0 | `TwkPermission` | Device | 1.7, 1.14 |
| [`openScreen`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.openScreen%28%29) | 2 | `""` | — | 1.7, 1.14 |
| [`openUrl`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.openUrl%28%29) | 2 | `EmptyResult` | — | 1.14 |
| [`getRawData`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.getRawData%28%29) | 1 | `Media<typeof MediaType.File>` | — | 1.7, 1.14 |

## Supported technologies

| Method | Args | Success payload | Permission or environment | Observed JS |
| --- | ---: | --- | --- | --- |
| [`livenessCheckCamera`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/supported-technologies/function-details?name=TWK.livenessCheckCamera%28%29) | 1 | `LivenessImage` | livenessCheckCamera | 1.14 |
| [`livenessCheckImageFromGallery`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/supported-technologies/function-details?name=TWK.livenessCheckImageFromGallery%28%29) | 1 | `LivenessImage` | livenessCheckImageFromGallery | 1.14 |
| [`livenessCheckImageFromFiles`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/supported-technologies/function-details?name=TWK.livenessCheckImageFromFiles%28%29) | 1 | `LivenessImage` | livenessCheckImageFromFiles | 1.14 |
| [`scanCode`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/supported-technologies/function-details?name=TWK.scanCode%28%29) | 0 | `{ value: string }` | Scanning Code | 1.7, 1.14 |
| [`openPassportMRZScannerCamera`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/supported-technologies/function-details?name=TWK.openPassportMRZScannerCamera%28%29) | 1 | `PassportScan` | openPassportMRZScannerCamera | 1.14 |
| [`openMapPicker`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/supported-technologies/function-details?name=TWK.openMapPicker%28%29) | 2 | `LocationResult` | openMapPicker | 1.14 |

## Performance monitoring

| Method | Args | Success payload | Permission or environment | Observed JS |
| --- | ---: | --- | --- | --- |
| [`generalLog`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/performance-monitoring/function-details?name=TWK.generalLog%28%29) | 3 | `EmptyResult` | Beta | 1.7, 1.14 |
| [`apiLog`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/performance-monitoring/function-details?name=TWK.apiLog%28%29) | 9 | `EmptyResult` | Beta | 1.7, 1.14 |

## Product integrations

| Method | Args | Success payload | Permission or environment | Observed JS |
| --- | ---: | --- | --- | --- |
| [`postCard`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/integrate-with-twk-products/function-details?name=TWK.postCard%28%29) | 2 | `{ twkId: string; code: string }` | Add Card | 1.7, 1.14 |
| [`addDocument`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/integrate-with-twk-products/function-details?name=TWK.addDocument%28%29) | 4 | `EmptyResult` | AddDocument | 1.14 |
| [`updateDocument`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/integrate-with-twk-products/function-details?name=TWK.updateDocument%28%29) | 4 | `EmptyResult` | UpdateDocument | 1.14 |
| [`deleteDocument`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/integrate-with-twk-products/function-details?name=TWK.deleteDocument%28%29) | 2 | `EmptyResult` | DeleteDocument | 1.14 |
| [`addCalendarEvent`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/integrate-with-twk-products/function-details?name=TWK.addCalendarEvent%28%29) | 10 | `CalendarResult` | addCalendarEvent | 1.14 |
| [`openWalletPicker`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/integrate-with-twk-products/function-details?name=TWK.openWalletPicker%28%29) | 2 | `WalletFile` | WalletPicker | 1.14 |
| [`updateCalendarEvent`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/integrate-with-twk-products/function-details?name=TWK.updateCalendarEvent%28%29) | 11 | `CalendarResult` | CalendarEvent | 1.14 |
| [`deleteCalendarEvent`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/integrate-with-twk-products/function-details?name=TWK.deleteCalendarEvent%28%29) | 1 | `Record<string, unknown>` | CalendarEvent | 1.14 |

## Payments

| Method | Args | Success payload | Permission or environment | Observed JS |
| --- | ---: | --- | --- | --- |
| [`setPaymentConfiguration`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/payments/function-details?name=setPaymentConfiguration%28%29) | 4 | `void` | — | 1.7, 1.14 |
| [`sendPaymentData`](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/payments/function-details?name=TWK.sendPaymentData%28%29) | 2 | `EmptyResult` | — | 1.14 |

## Additional script methods

| Method | Args | Success payload | Permission or environment | Observed JS |
| --- | ---: | --- | --- | --- |
| `V2.generateToken` | 0 | `TwkToken` | Generate Access Token | 1.7, 1.14 |
| `getUserHealthStatus` | 0 | `HealthStatus` | — | 1.7, 1.14 |
| `getUserDisabilityType` | 0 | `Record<string, unknown>` | — | 1.7, 1.14 |
| `V2.getUserNationality` | 0 | `NationalityV2` | — | 1.14 |
| `V2.getUserVehicles` | 0 | `{ vehicles: VehicleV2[] }` | — | 1.14 |
| `logConsolErrors` | 0 | `void` | — | 1.14 |
| `startApiIntercept` | 0 | `void` | — | 1.7, 1.14 |
