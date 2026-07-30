import { api } from "./axios";

type UserRegisterType = {
  role: string,
  email: string,
  username: string,
  countryCode?: string,
  phoneNumber?: string,
}

export type EditUserDetailsPayload = {
  username?: string;
  countryCode?: string;
  phoneNumber?: string;
}

export const getUsersByCompanyId = (companyId: string) =>
  api.get("users", { params: { companyId } });

export const userRegister = (data: UserRegisterType) =>
  api.post("auth/register", data);

export const getCommanderRegister = () =>
  api.get("users/commanders");

export const editUserDetails = (data: EditUserDetailsPayload) =>
  api.patch("users", data);
