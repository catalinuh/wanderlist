import { initialState } from './appContext';

const reducer = (state, action) => {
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
    case 'SETUP_USER_BEGIN':
      return { ...state, isLoading: true };
    case 'SETUP_USER_SUCCESS':
      return {
        ...state,
        isLoading: false,
        token: action.payload.token,
        user: action.payload.user,
        userLocation: action.payload.userLocation,
        jobLocation: action.payload.jobLocation,
        showAlert: true,
        alertType: 'success',
        alertText: action.payload.alertText,
      };
    case 'SETUP_USER_ERROR':
      return {
        ...state,
        isLoading: false,
        showAlert: true,
        alertType: 'danger',
        alertText: action.payload.msg,
      };
    case 'TOGGLE_SIDEBAR':
      return {
        ...state,
        showSidebar: !state.showSidebar,
      };
    case 'LOGOUT_USER':
      return {
        ...initialState,
        user: null,
        token: null,
        userLocation: '',
        jobLocation: '',
      };
    case 'UPDATE_USER_BEGIN':
      return { ...state, isLoading: true };
    case 'UPDATE_USER_SUCCESS':
      return {
        ...state,
        isLoading: false,
        token: action.payload.token,
        user: action.payload.user,
        userLocation: action.payload.userLocation,
        jobLocation: action.payload.jobLocation,
        showAlert: true,
        alertType: 'success',
        alertText: 'User Profile Updated!',
      };
    case 'UPDATE_USER_ERROR':
      return {
        ...state,
        isLoading: false,
        showAlert: true,
        alertType: 'danger',
        alertText: action.payload.msg,
      };
    case 'HANDLE_CHANGE':
      return {
        ...state,
        page: 1,
        [action.payload.name]: action.payload.value,
      };
    case 'CLEAR_VALUES':
      return {
        ...state,
        isEditing: false,
        editExpId: '',
        showSidebar: false,
        experienceLocation: state.userLocation || '',
        startDate: '',
        endDate: '',
        pictures: [],
        notablePlaces: [],
        journalEntry: '',
      };
    default:
      throw new Error('No such action: ', action.type);
  }
};

export default reducer;
