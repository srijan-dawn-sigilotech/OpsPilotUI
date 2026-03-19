import { axiosClient } from "./axios";

export type userRegisterType={
  role: string,
  email: string,
  password: string,
  username: string
}

export const getUsersByCompanyId = async (companyId: string) => {
  return await axiosClient().get(
    `/users/getUsersByCompanyId/${companyId}`
  );
};

export const userRegister = async (data: userRegisterType) => {
  return await axiosClient().post("auth/register", data);
};