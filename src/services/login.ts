import { axiosClient, axiosClientWithoutAuth } from "./axios";

type LoginType = {
  email: string,
  password: string
}

type companyRegisterType = {
  companyName: string,
  adminEmail: string,
  adminPassword: string,
  description: string
}

type ResetPasswordType = {
  oldPassword: string;
  newPassword: string;
  retypePassword: string;
}

export const resetPassword = async (data: ResetPasswordType) => {
  return await axiosClient().post("password/reset-password", data);
}

export const companyRegister = async (data: companyRegisterType) => {
  return await axiosClient().post("auth/create-company", data);
}

export const loginService = async (data: LoginType) => {
  return await axiosClient().post("auth/login", data);
}

export const meService = () => {
  return axiosClient().get("auth/me");
}

export const temporaryPassword = async (email: string) => {
  return axiosClient().post(`/password/temporary-password`, {
    params: { email: email }
  });
}
