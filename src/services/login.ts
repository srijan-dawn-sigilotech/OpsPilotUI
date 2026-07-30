import { api } from "./axios";

type LoginType = {
  email: string;
  password: string;
};

type companyRegisterType = {
  companyName: string;
  adminEmail: string;
  adminPassword: string;
  description: string;
};

type ResetPasswordType = {
  oldPassword: string;
  newPassword: string;
  retypePassword: string;
};

export const resetPassword = (data: ResetPasswordType) =>
  api.post("password/reset-password", data);

export const companyRegister = (data: companyRegisterType) =>
  api.post("auth/create-company", data);

export const loginService = (data: LoginType) =>
  api.post("auth/login", data);

export const meService = () =>
  api.get("auth/me");

export const temporaryPassword = (email: string) =>
  api.post(`password/temporary-password`, {email});
