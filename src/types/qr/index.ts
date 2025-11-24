import type { IMaybe } from "~/types";
import type { Errors } from "~/types/util";

export type QrType = "product" | "wine";
export type QrModel = "product" | "lot";

export interface Qr {
  objectId: string;
  type: QrType;
  model: QrModel;
  certificateId: string;
  organizationName: IMaybe<string>;
}

export interface QrData {
  qrData: {
    data: Qr;
    error: string;
    errors: Errors;
  };
}
