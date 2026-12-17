import { DeviceAppearance } from "./types/twk-enums";
import type { TwkHelper } from "./types/twk";
import type { DeviceInfo, TwkResponse } from "./types/twk-responses";

type Capabilities = Pick<TwkHelper, "generateToken" | "getDeviceInfo" | "askCameraPermission">;

export class TwkError extends Error {
  constructor(readonly reason: "unavailable" | "rejected" | "failed" | "malformed") {
    super("TWK call " + reason);
  }
}

async function read<T>(call: () => Promise<TwkResponse<T>>): Promise<T> {
  let reply: TwkResponse<T>;
  try {
    reply = await call();
  } catch {
    throw new TwkError("rejected");
  }
  if (reply?.success === false) throw new TwkError("failed");
  if (reply?.success !== true || reply.result == null) throw new TwkError("malformed");
  return reply.result;
}

export class TwkService {
  constructor(private readonly resolveHost: () => Partial<Capabilities> | undefined =
    () => typeof window === "undefined" ? undefined : window.TWK) {}

  async generateToken(): Promise<string> {
    const host = this.resolveHost();
    if (typeof host?.generateToken !== "function") throw new TwkError("unavailable");
    const { token } = await read(() => host.generateToken!());
    if (typeof token !== "string" || !token.trim()) throw new TwkError("malformed");
    return token;
  }

  async getDeviceInfo(): Promise<DeviceInfo> {
    const host = this.resolveHost();
    if (typeof host?.getDeviceInfo !== "function") throw new TwkError("unavailable");
    const data = await read(() => host.getDeviceInfo!());
    const appearance = Object.values(DeviceAppearance).find(
      value => data.appearance === value || data.appearance === String(value)
    );
    if (appearance === undefined ||
        typeof data.app_language !== "string" ||
        (data.device_model !== undefined && typeof data.device_model !== "string") ||
        (data.os_version !== undefined && typeof data.os_version !== "string")) {
      throw new TwkError("malformed");
    }
    return { ...data, appearance };
  }

  async requestCameraPermission(): Promise<boolean> {
    const host = this.resolveHost();
    if (typeof host?.askCameraPermission !== "function") throw new TwkError("unavailable");
    const { granted } = await read(() => host.askCameraPermission!());
    if (typeof granted !== "boolean") throw new TwkError("malformed");
    return granted;
  }
}
