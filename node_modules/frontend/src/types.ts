import { APP_STATUS } from "./App";

export type Data = Array<Record<string, string>> | undefined;

export type ApiResponse = {
  data: Record<string, string>[];
  message: string;
};

export type AppStatusType = (typeof APP_STATUS)[keyof typeof APP_STATUS];
