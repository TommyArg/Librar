import { Navigate, Outlet } from 'react-router-dom';
import { useMe } from '../hooks/useMe';

export const AdminRoute = () => {
    const { data: me, isLoading } = useMe();

    if (isLoading) return null;

    const roleName = me?.roleName?.toUpperCase();
    const isAdmin =
        roleName === 'ADMIN' ||
        roleName === 'ROLE_ADMIN' ||
        me?.role === 1; // fallback por ID: ROLE_ADMIN = 1

    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};