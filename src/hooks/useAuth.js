import { useSelector, useDispatch } from 'react-redux';
import { logout, setUser } from '../store/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, isLoading, error } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleSetUser = (userData) => {
    dispatch(setUser(userData));
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    logout: handleLogout,
    setUser: handleSetUser,
  };
};

export default useAuth;