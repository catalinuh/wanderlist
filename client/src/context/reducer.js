import {
  DISPLAY_ALERT,
  CLEAR_ALERT,
  REGISTER_USER_BEGIN,
  REGISTER_USER_SUCCESS,
  REGISTER_USER_ERROR,
} from './actions';

const reducer = (state, action) => {
  const { token, user, userLocation, jobLocation } = action.payload;

  switch (action.type) {
    case 'SHOW_ALERT':
      return {
        ...state,
        showAlert: true,
        alertType: 'danger',
        alertText: 'Please fill in all fields',
      };
    case 'CLEAR_ALERT':
      return {
        ...state,
        showAlert: false,
        alertType: '',
        alertText: '',
      };
    case 'REGISTER_USER_BEGIN':
      return { ...state, isLoading: true };
    case 'REGISTER_USER_SUCCESS':
      return {
        ...state,
        isLoading: false,
        token,
        user,
        userLocation,
        jobLocation,
        showAlert: true,
        alertType: 'success',
        alertText: 'User created! Redirecting...',
      };
    case 'REGISTER_USER_ERROR':
      return;

    default:
      return state;
  }
};

export default reducer;
