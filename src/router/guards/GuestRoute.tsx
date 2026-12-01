import { Navigate } from 'react-router';

export function GuestRoute() {

    const isAuth = false;

    return (
        <Navigate to={isAuth ? "/" : "/login"} />
    );
}