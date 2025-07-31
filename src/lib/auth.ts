export function getCurrentUser() {
  try {
    const raw = sessionStorage.getItem('user') || localStorage.getItem('user');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
export function getAccessToken() {
  return sessionStorage.getItem('token') || localStorage.getItem('token');
}

export function resetSession() {
  localStorage.clear();

}
export const removeAuthData = () => {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
  sessionStorage.removeItem('user');
  sessionStorage.removeItem('token');
};
