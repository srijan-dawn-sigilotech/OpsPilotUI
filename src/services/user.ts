import { axiosClient } from "./axios";

type userRegisterType = {
  role: string,
  email: string,
  username: string
}

export const getUsersByCompanyId = async (companyId: string) => {
  return await axiosClient().get("/users", { params: {companyId} });
}

export const userRegister = async (data: userRegisterType) => {
  return await axiosClient().post("auth/register", data);
}

export const getCommanderRegister = async () =>{
  return await axiosClient().get("/users/commanders")
}
