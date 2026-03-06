import { axiosClient } from "./axios"

export type LoginType = {
  email: string,
  password: string
}

export const loginService = async (email: string, password: string) => {
  return await axiosClient().post("/auth/login", { email, password });
};