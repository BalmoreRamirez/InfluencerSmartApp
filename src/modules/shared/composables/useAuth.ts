export default function useAuth() {
  const getUser = () => {
    try {
      return JSON.parse(localStorage.getItem('session.user') || 'null');
    } catch (e) {
      return null;
    }
  };

  const getRole = () => localStorage.getItem('session.role') || 'guest';

  const setSession = (user: any, role?: string) => {
    if (user) localStorage.setItem('session.user', JSON.stringify(user));
    if (role) localStorage.setItem('session.role', role);
  };

  const clearSession = () => {
    localStorage.removeItem('session.user');
    localStorage.removeItem('session.role');
  };

  const getCompanyId = () => {
    const u = getUser();
    return u?.company_id || 'company-1';
  };

  return { getUser, getRole, setSession, clearSession, getCompanyId };
}
