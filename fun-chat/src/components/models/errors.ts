type ErrorName = 'CONNECTION_ALREADY_HAS_USER' | 'INCORRECT_PASSWORD' | 'USER_ALREADY_LOGGED_IN';

interface ErrorMap {
  errorText: string;
  errorToShow: string;
}

type Error = Record<ErrorName, ErrorMap>;

export const errors: Error = {
  CONNECTION_ALREADY_HAS_USER: {
    errorText: 'another user is already authorized in this connection',
    errorToShow: 'This tab already has a logged-in user',
  },
  INCORRECT_PASSWORD: {
    errorText: 'incorrect password',
    errorToShow: 'Invalid password',
  },
  USER_ALREADY_LOGGED_IN: {
    errorText: 'a user with this login is already authorized',
    errorToShow: 'User already logged in on another tab',
  },
};
