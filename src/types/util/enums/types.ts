import type {
  AppContentType,
  AppStorage,
  ChartEnum,
  CreateOrEditEnum,
  dataSourceStatus,
  EducationStatusEnum,
  HttpMethodType,
  LoggerEnum,
  senderType,
  SizeEnum,
  SkeletonType,
  SocialAuthEnum,
  ThemeEnum,
  UserTypeEnum,
} from ".";

export type IAppStorage = (typeof AppStorage)[keyof typeof AppStorage];
export type IHttpMethodType =
  (typeof HttpMethodType)[keyof typeof HttpMethodType];
export type IAppContentType =
  (typeof AppContentType)[keyof typeof AppContentType];
export type IThemeEnum = (typeof ThemeEnum)[keyof typeof ThemeEnum];
export type ISizeEnum = (typeof SizeEnum)[keyof typeof SizeEnum];
export type IUserTypeEnum = (typeof UserTypeEnum)[keyof typeof UserTypeEnum];
export type ILoggerEnum = (typeof LoggerEnum)[keyof typeof LoggerEnum];
export type senderType = (typeof senderType)[keyof typeof senderType];
export type SocialAuthEnum =
  (typeof SocialAuthEnum)[keyof typeof SocialAuthEnum];
export type SkeletonType = (typeof SkeletonType)[keyof typeof SkeletonType];
export type IChartEnum = (typeof ChartEnum)[keyof typeof ChartEnum];
export type IDataSourceStatus =
  (typeof dataSourceStatus)[keyof typeof dataSourceStatus];
export type ICreateOrEditEnum =
  (typeof CreateOrEditEnum)[keyof typeof CreateOrEditEnum];
export type IEducationStatusEnum =
  (typeof EducationStatusEnum)[keyof typeof EducationStatusEnum];
