import { type IUserTypeEnum } from "~/utils/enums";
import type { IBorrower, IUserInvestor } from "../onboarding";
import type { ICommon, IMaybe } from "../util";

export interface IUser {
  uid: string;
  email: string;
  first_name: string;
  last_name: string;
  middle_name: IMaybe<string>;
  date_of_birth: IMaybe<string>;
  phone_number: string;
  country_code: IMaybe<string>;
  suffix: IMaybe<string>;
  title: string;
  account_type: IUserTypeEnum;
  profile_pic: IMaybe<string>;
  borrower: IMaybe<IBorrower>;
  investor: IMaybe<IUserInvestor>;
  email_verified: boolean;
  onboarded: boolean;
  signature: IMaybe<string>;
  newsletter_email: IMaybe<string>;
}

export interface ISocialAuth {
  access_token: string;
  social_type: string;

  social_id?: string;
  user_type?: string;
  redirect_uri?: string;
  app_id?: string;
}

export interface ICreateAccount {
  email: string;
  password: string;
  account_type: IUserTypeEnum;
}

export interface IResetPassword {
  email: string;
  otp: string;
  password: string;
}

export interface ILogin {
  email: string;
  password: string;
  remember?: boolean;
}

export interface ILoginResponse {
  tokens: ITokens;
  user: IUser;
}

export interface ITokens {
  access: IAccess;
  refresh: IAccess;
}

export interface IAccess {
  value: string;
  lifetime: number;
}

export interface ILevel extends ICommon {
  created_at: string;
  updated_at: string;
}

export interface IEmploymentType extends ICommon {
  sub_types: ICommon[];
}

export interface IFacebookResponse {
  name: string;
  email: string;
  picture: {
    data: {
      height: number;
      is_silhouette: boolean;
      url: string;
      width: number;
    };
  };
  id: string;
  userID: string;
  expiresIn: number;
  accessToken: string;
  graphDomain: string;
  data_access_expiration_time: number;
}

export type IResponseMessage = {
  message: string;
};

export interface IVerifyEmailResponse {
  tokens: ITokens;
}
