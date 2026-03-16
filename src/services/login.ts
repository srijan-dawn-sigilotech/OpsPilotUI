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

export type userRegisterType={
  role: string,
  email: string,
  password: string,
  username: string
}

export const companyRegister = async (data: companyRegisterType) => {
  return await axiosClientWithoutAuth().post("auth/create-company", data);
};


export const loginService = async (data:LoginType) => {
  return await axiosClient().post("auth/login", data);
};

export const userRegister = async (data: userRegisterType) => {
  return await axiosClient().post("auth/register", data);
};

export const meService=()=>{
  return axiosClient().get("auth/me");
}


