/* eslint-disable react-refresh/only-export-components -- context + hook */
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

export const ADMIN_AUTH_KEY = 'subhanvaya_admin_ok'

type AdminSessionValue = {
  isAdmin: boolean
  loginAdmin: () => void
  logoutAdmin: () => void
}

const AdminSessionContext = createContext<AdminSessionValue | null>(null)

export function AdminSessionProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(
    () => typeof sessionStorage !== 'undefined' && sessionStorage.getItem(ADMIN_AUTH_KEY) === '1',
  )

  const loginAdmin = useCallback(() => {
    sessionStorage.setItem(ADMIN_AUTH_KEY, '1')
    setIsAdmin(true)
  }, [])

  const logoutAdmin = useCallback(() => {
    sessionStorage.removeItem(ADMIN_AUTH_KEY)
    setIsAdmin(false)
  }, [])

  const value = useMemo(
    () => ({ isAdmin, loginAdmin, logoutAdmin }),
    [isAdmin, loginAdmin, logoutAdmin],
  )

  return <AdminSessionContext.Provider value={value}>{children}</AdminSessionContext.Provider>
}

export function useAdminSession() {
  const ctx = useContext(AdminSessionContext)
  if (!ctx) throw new Error('useAdminSession must be used within AdminSessionProvider')
  return ctx
}
