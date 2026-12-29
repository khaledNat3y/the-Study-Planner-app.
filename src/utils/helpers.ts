// TODO: Implement this module for the Study Planner app.

import axios from 'axios';

export const getApiErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    // Backend returned an error response
    if (error.response) {
      const status = error.response.status;
      const data = error.response.data;

      if (typeof data?.detail === 'string') {
        return data.detail;
      }

      if (Array.isArray(data?.detail)) {
        return data.detail
          .map((item: { msg?: string }) => item.msg || 'Validation error')
          .join('\n');
      }

      if (data?.message) {
        return data.message;
      }

      switch (status) {
        case 400:
          return 'Invalid request. Please check your data.';
        case 401:
          return 'Incorrect email or password.';
        case 403:
          return 'You are not allowed to perform this action.';
        case 404:
          return 'Requested resource was not found.';
        case 422:
          return 'Please check the entered information.';
        case 500:
          return 'Server error. Please try again later.';
        default:
          return `Request failed with status ${status}`;
      }
    }

    // Request was sent but no response received
    if (error.request) {
      return 'Cannot connect to the server. Check your internet connection or server availability. If using Web, this may also be a CORS issue.';
    }

    return error.message || 'Something went wrong.';
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'An unexpected error occurred.';
};
