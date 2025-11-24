import type { AxiosRequestConfig } from "axios";
import type {
  FunctionComponent,
  LazyExoticComponent,
  ReactElement,
  ReactNode,
} from "react";
import type { IHttpMethodType } from "~/utils/enums";

export type IMaybe<T> = T | null;

export type LoadingI = {
  key: number;
};

export type ISelect = {
  value: string;
  label: string | ReactNode;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type INotSure = any;

// GENERIC TYPES

type NestedValue = string | boolean | number | NestedObject;

export type NestedObject = {
  [key: string]: NestedValue;
};

export interface IGenericObject {
  [key: string]: string | number | boolean | string[] | number[];
}

export interface IGeneric<T = unknown | INotSure> {
  [key: string]: T;
}

export type NamePath = string | number | (string | number)[];

export interface IRoute {
  path: string;
  element: LazyExoticComponent<FunctionComponent<INotSure>>;
  layout?: ReactElement;
  sub?: ISubRoute[];
}

export interface ISubRoute {
  path: string;
  subElement: LazyExoticComponent<FunctionComponent<INotSure>>;
  layout?: ReactNode;
}

export interface IApiResponse<T = Record<string, unknown> | unknown> {
  data: T;
  message: string;
  status: boolean;
}

export interface IWithPagination<T = Record<string, unknown> | unknown> {
  count: number;
  next: IMaybe<number | string>;
  page: number;
  previous: IMaybe<number | string>;
  results: T;
}

export interface IDefaultApiObject {
  uid: string;
  created_at?: string;
  updated_at?: string;
}

export interface ICommon extends IDefaultApiObject {
  name: string;
}

interface IChartBase {
  value: number;
}

export interface IColumnChart extends IChartBase {
  title: string;
  type: string;
}

export interface IBarChart extends IChartBase {
  name: string;
}

export interface ILineChart extends IChartBase {
  date: string;
  category: string;
}

export interface IDoughnutChart extends IChartBase {
  type: string;
}

export interface ISelectOption {
  label: string;
  value: string;
}

export interface IMenuType {
  key: string;
  label: string;
  icon?: ReactNode;
  to?: string;
  onClick?: () => void;
  children?: IMenuType[];
}

export interface StoredData<T> {
  data: T;
  expiry: number; // Expiry timestamp in days
}

export interface IStorage<T = INotSure> {
  key: string;
  value: T;
  ttl: number; // Time-to-live in days
}

export interface IAppRequest extends AxiosRequestConfig {
  url: string;
  method?: IHttpMethodType;
  useToken?: boolean;
  useLocale?: boolean;
}

export type SVGProps = React.SVGProps<SVGSVGElement>;

export interface ErrorsLocation {
  [key: string]: unknown;
}
export interface Errors {
  message: string;
  location: ErrorsLocation;
}

export interface IGetTypeFile {
  name: string;
  contentType: string;
}