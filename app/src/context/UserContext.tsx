import { createContext, useState, useContext } from 'react';
import axiosInstance from '../services/axios';

export interface UserContextType {
  user: {
    id: string;
    name: string;
    email: string;
    pseudo: string;
  } | null;
  fetchUserData: () => void;
}

export const UserContext = createContext<UserContextType>({
  user: null,
  fetchUserData: () => {},
});

export const UserContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState(null);

  const fetchUserData = async () => {
    try {
      const response = await axiosInstance.get('/me');
      setUser(response.data);
    } catch (error) {
      console.error('Failed to fetch user data:', error);
      setUser(null);
    }
  };

  return (
    <UserContext.Provider value={{ user, fetchUserData }}>
      {children}
    </UserContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useAuth must be used within a UserContextProvider');
  }
  return context;
};
