import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const VALID_ROLES = new Set(['all', 'swe', 'data']);

const getRoleFromURL = () => {
  if (typeof window === 'undefined') return 'all';
  const param = new URLSearchParams(window.location.search).get('role')?.toLowerCase();
  return VALID_ROLES.has(param) ? param : 'all';
};

const RoleContext = createContext({
  role: 'all',
  setRole: () => {},
});

export const RoleProvider = ({ children }) => {
  const [role, setRoleState] = useState(getRoleFromURL);

  useEffect(() => {
    const onPopState = () => setRoleState(getRoleFromURL());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const setRole = useCallback((nextRole) => {
    const normalized = VALID_ROLES.has(nextRole) ? nextRole : 'all';
    setRoleState(normalized);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('role', normalized);
      window.history.replaceState(null, '', url.toString());
    }
  }, []);

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = () => useContext(RoleContext);

