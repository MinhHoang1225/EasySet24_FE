export function getCurrentUser() {
  try {
    const raw = localStorage.getItem('user');
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
export function getAccessToken() {
  return localStorage.getItem('token');
}

export function resetSession() {
  localStorage.clear();

}
export const removeAuthData = () => {
  localStorage.clear();
};