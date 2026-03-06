export function useAuth() {
  const token = localStorage.getItem("API_token");
  const role = localStorage.getItem("role_person");
  
  return {
    token,
    role,
    isAuthenticated: !!token,
  };
}