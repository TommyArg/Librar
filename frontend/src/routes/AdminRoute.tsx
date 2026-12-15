import { Navigate, Outlet } from 'react-router-dom';
import { useMe } from '../hooks/useMe';

export const AdminRoute = () => {
    const { data: me, isLoading } = useMe();

    if (isLoading) return null; // Opcional: poner un spinner

    const isAdmin = me?.role?.name?.toUpperCase() === 'ADMIN' || me?.role?.name?.toUpperCase() === 'ROLE_ADMIN';

    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};