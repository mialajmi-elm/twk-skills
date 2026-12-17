// Module-local values for helpers with this numeric mapping. No globals or ambient const enums.
export const LogType = { Info: 1, Warning: 2, Error: 3, Debug: 4 } as const;
export type LogType = (typeof LogType)[keyof typeof LogType];

export const MethodType = { GET: 1, POST: 2, PUT: 3, DELETE: 4, PATCH: 5 } as const;
export type MethodType = (typeof MethodType)[keyof typeof MethodType];
