import { Navigate, Outlet } from 'react-router';

export function GuestRoute() {

    const isAuth = false;

    return isAuth ? <Navigate to="/" /> : <Outlet />;
}