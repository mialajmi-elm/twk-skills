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
