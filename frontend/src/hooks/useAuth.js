
import { useSelector } from 'react-redux';

function useAuth() {
    const auth = useSelector((state) => state.auth);

    return {
        user: auth.user,
        token: auth.token,
        isAuthenticated: auth.isAuthenticated,
        loading: auth.loading,
        error: auth.error
    };
}

export default useAuth;
