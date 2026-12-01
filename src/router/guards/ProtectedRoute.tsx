import { Navigate } from 'react-router';

export function ProtectedRoute() {

    const isAuth = true;

    return (
        <Navigate to={isAuth ? "/favourites" : "/login"} />
    );
}