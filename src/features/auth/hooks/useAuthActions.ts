
import { useState } from 'react';

import {
  loginService,
  meService,
  registerService,
} from '../service/auth.service';
import { getApiErrorMessage } from '../../../utils/helpers';

export const useAuthActions = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Login
  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);

    try {
      const res = await loginService({
        email,
        password,
      });

      return res;
    } catch (err: unknown) {
      const message =
        getApiErrorMessage(err)
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Register
  const register = async (
    email: string,
    password: string,
    name: string
  ) => {
    setLoading(true);
    setError(null);

    try {
      const res = await registerService({
        email,
        password,
        name,
      });

      return res;
    } catch (err: unknown) {
      const message =
        getApiErrorMessage(err)
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Get Current User
  const meAuth = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await meService();
      return res;
    } catch (err: unknown) {
      const message =
        getApiErrorMessage(err)
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    login,
    register,
    meAuth,
    loading,
    error,
  };
};
