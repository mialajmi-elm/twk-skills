// Module-local values for helpers with this numeric mapping. No globals or ambient const enums.
/** Severity codes for beta general logs. */
export const LogType = { Info: 1, Warning: 2, Error: 3, Debug: 4 } as const;
/** A value from {@link LogType}. */
export type LogType = (typeof LogType)[keyof typeof LogType];

/** HTTP methods encoded by apiLog. */
export const MethodType = { GET: 1, POST: 2, PUT: 3, DELETE: 4, PATCH: 5 } as const;
/** A value from {@link MethodType}. */
export type MethodType = (typeof MethodType)[keyof typeof MethodType];

/** Numeric host display modes. */
export const DeviceAppearance = { Light: 1, Dark: 2 } as const;
/** A value from {@link DeviceAppearance}. */
export type DeviceAppearance = (typeof DeviceAppearance)[keyof typeof DeviceAppearance];

/** Gender codes in profile and family data. */
export const Gender = { Male: 1, Female: 2 } as const;
/** A value from {@link Gender}. */
export type Gender = (typeof Gender)[keyof typeof Gender];

/** Numeric profile blood groups. O negative precedes O positive. */
export const BloodType = {
  APositive: 1,
  ANegative: 2,
  BPositive: 3,
  BNegative: 4,
  ABPositive: 5,
  ABNegative: 6,
  ONegative: 7,
  OPositive: 8,
} as const;
/** A value from {@link BloodType}. */
export type BloodType = (typeof BloodType)[keyof typeof BloodType];

/** Known status examples. Future host values may differ. */
export const MaritalStatus = { Single: "single", Married: "married" } as const;
/** A value from {@link MaritalStatus}. */
export type MaritalStatus = (typeof MaritalStatus)[keyof typeof MaritalStatus];

/** Content kind returned by file and media selectors. */
export const MediaType = { Image: "image", Video: "video", File: "file" } as const;
/** A value from {@link MediaType}. */
export type MediaType = (typeof MediaType)[keyof typeof MediaType];

/** Documented successful share result. */
export const ShareStatus = { Success: "success" } as const;
/** A value from {@link ShareStatus}. */
export type ShareStatus = (typeof ShareStatus)[keyof typeof ShareStatus];

/** Helper 1.14 values. Confirm telephone and mail routing on device before use. */
export const UrlType = { Http: 1, Tel: 2, MailTo: 3, DeepLink: 4, Sms: 5 } as const;
/** A value from {@link UrlType}. */
export type UrlType = (typeof UrlType)[keyof typeof UrlType];

/** Portal openUrl table. Mail and phone differ from the helper constants. */
export const PortalUrlType = { Http: 1, MailTo: 2, Tel: 3, Sms: 5 } as const;
/** A value from {@link PortalUrlType}. */
export type PortalUrlType = (typeof PortalUrlType)[keyof typeof PortalUrlType];

/** Selection modes. Documents is reserved pending host support. */
export const WalletPickerType = { All: 0, Cards: 1, Documents: 2 } as const;
/** A value from {@link WalletPickerType}. */
export type WalletPickerType = (typeof WalletPickerType)[keyof typeof WalletPickerType];

/** Calendar repetition mode. */
export const CalendarEventRecurringType = { None: 1, Daily: 2, Weekly: 3 } as const;
/** A value from {@link CalendarEventRecurringType}. */
export type CalendarEventRecurringType = (typeof CalendarEventRecurringType)[keyof typeof CalendarEventRecurringType];

/** Anchor for a calendar reminder. */
export const CalendarEventReminderType = { StartDate: 1, EndDate: 2 } as const;
/** A value from {@link CalendarEventReminderType}. */
export type CalendarEventReminderType = (typeof CalendarEventReminderType)[keyof typeof CalendarEventReminderType];

/** Reminder offsets encoded as ordinal codes, not durations. */
export const CalendarEventReminderBeforeType = {
  FiveMinutes: 1,
  TenMinutes: 2,
  FifteenMinutes: 3,
  TwentyMinutes: 4,
  OneHour: 5,
  TwoHours: 6,
  OneDay: 7,
  TwoDays: 8,
  OneWeek: 9,
  TwoWeeks: 10,
} as const;
/** A value from {@link CalendarEventReminderBeforeType}. */
export type CalendarEventReminderBeforeType = (typeof CalendarEventReminderBeforeType)[keyof typeof CalendarEventReminderBeforeType];

/** Configuration keys accepted by the v1.14 liveness wrappers. */
export const LivenessCheckConfigurationType = {
  FaceDetectionEnabled: 1,
  FaceDetectionRatio: 2,
  GlassesDetectionEnabled: 3,
  GlassesDetectionRatio: 4,
  FaceCentralVerticalEnabled: 5,
  FaceCentralVerticalRatio: 6,
  MouthDetectionEnabled: 7,
  MouthDetectionRatio: 8,
  EyesColorDetectionEnabled: 9,
  EyesColorDetectionRatio: 10,
  LightningDetectionEnabled: 11,
  LightningDetectionRatio: 12,
  EyesDetectionEnabled: 13,
  EyesDetectionRatio: 14,
  BackgroundDetectionEnabled: 15,
  BackgroundDetectionRatio: 16,
  HeadWearCheckEnabled: 17,
  AllowedPhotoTypes: 18,
  IsFemale: 19,
  PhotoWidthInPx: 20,
  PhotoHeightInPx: 21,
  MaxPhotoSizeInKb: 22,
} as const;
/** A value from {@link LivenessCheckConfigurationType}. */
export type LivenessCheckConfigurationType = (typeof LivenessCheckConfigurationType)[keyof typeof LivenessCheckConfigurationType];

/** Local service failure categories, separate from the platform error code. */
export const TwkErrorReason = {
  Unavailable: "unavailable",
  Rejected: "rejected",
  Failed: "failed",
  Malformed: "malformed",
} as const;
/** A value from {@link TwkErrorReason}. */
export type TwkErrorReason = (typeof TwkErrorReason)[keyof typeof TwkErrorReason];

/** Common share MIME types. Other image and text subtypes require host support. */
export const ShareMimeType = { Png: "image/png", Pdf: "application/pdf", PlainText: "text/plain" } as const;
/** A value from {@link ShareMimeType}. */
export type ShareMimeType = (typeof ShareMimeType)[keyof typeof ShareMimeType];

/** Selected documented platform codes. Interpret codes in the context of the failing method. */
export const KnownErrorCode = {
  NoPassports: 204,
  BetaUnauthorized: 401,
  Cancelled: 444,
  Offline: 1000003,
  PermissionDenied: 1000006,
  InvalidService: 1000007,
  TokenUnavailable: 1000008,
  ConnectionUnavailable: 1000011,
  ImageMissing: 1000012,
  UnsupportedShareType: 1000014,
  InvalidShareContent: 1000015,
  ServiceNotFound: 1000016,
  UnknownCurrency: 1000020,
  ScanTimeout: 1000022,
  InvalidUrl: 10000017,
  InvalidUrlType: 10000018,
} as const;
/** A value from {@link KnownErrorCode}. */
export type KnownErrorCode = (typeof KnownErrorCode)[keyof typeof KnownErrorCode];

/** Calendar validation and partner errors. Backend-specific codes can also occur. */
export const CalendarErrorCode = {
  TitleRequired: 104003,
  TitleTooLong: 104004,
  DescriptionRequired: 104005,
  DescriptionTooLong: 104006,
  StartDateRequired: 104007,
  EndDateRequired: 104008,
  InvalidDateOrder: 104009,
  StartTimeRequired: 104010,
  EndTimeRequired: 104011,
  InvalidTimeOrder: 104012,
  InvalidRecurrence: 104013,
  InvalidReminder: 104014,
  InvalidQr: 104016,
  QrTooLong: 104017,
  InvalidLatitude: 104018,
  InvalidLongitude: 104019,
  PartnerMissing: 100008,
  EnqueueFailed: 100009,
} as const;
/** A value from {@link CalendarErrorCode}. */
export type CalendarErrorCode = (typeof CalendarErrorCode)[keyof typeof CalendarErrorCode];
