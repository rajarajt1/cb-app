export function useAuth() {
  return {
    user: null,
    token: null,
    role: null,
    isAuthenticated: false,
  };
}
