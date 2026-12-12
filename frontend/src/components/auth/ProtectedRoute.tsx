import { Navigate, Outlet } from 'react-router-dom'
import { useAppStore, type StaffRole } from '../../context/useAppStore'

interface ProtectedRouteProps {
  allowedRoles: StaffRole[]
}

export default function ProtectedRoute({ allowedRoles }: ProtectedRouteProps) {
  const { authUser } = useAppStore()

  if (!authUser) {
    return <Navigate to="/admin/login" replace />
  }

  if (!allowedRoles.includes(authUser.role)) {
    return <Navigate to="/403" replace />
  }

  return <Outlet />
}
