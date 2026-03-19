import { axiosClient, axiosClientWithoutAuth } from "./axios"

export type LoginType = {
  email: string,
  password: string
}

export type companyRegisterType={
  companyName:string,
  adminEmail:string,
  adminPassword:string,
  description:string
}

export type ResetPasswordType = {
  oldPassword: string;
  newPassword: string;
  retypePassword: string;
};

export const resetPassword = async (data: ResetPasswordType) => {
  return await axiosClient().post("password/reset-password", data);
};

export const companyRegister = async (data: companyRegisterType) => {
  return await axiosClientWithoutAuth().post("auth/create-company", data);
};

export const loginService = async (data:LoginType) => {
  return await axiosClient().post("auth/login", data);
};

export const meService=()=>{
  return axiosClient().get("auth/me");
}
