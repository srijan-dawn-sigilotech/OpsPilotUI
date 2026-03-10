export function useAuth() {
  const token = localStorage.getItem("API_token");
  const role = JSON.parse(localStorage.getItem( "role_person")||"null");
  const name= JSON.parse(localStorage.getItem( "UserName")||"");
  
  return {
    token,
    role,
    name,
    isAuthenticated: !!token,
  };
}