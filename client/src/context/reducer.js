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
        experienceLocation: action.payload.experienceLocation,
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
        experienceLocation: '',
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
        experienceLocation: action.payload.experienceLocation,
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
    case 'CREATE_EXP_BEGIN':
      return { ...state, isLoading: true };
    case 'CREATE_EXP_SUCCESS':
      return {
        ...state,
        isLoading: false,
        showAlert: true,
        alertType: 'success',
        alertText: 'New Experience Added!',
      };
    case 'CREATE_EXP_ERROR':
      return {
        ...state,
        isLoading: false,
        showAlert: true,
        alertType: 'danger',
        alertText: action.payload.msg,
      };
    case 'GET_EXPS_BEGIN':
      return { ...state, isLoading: true, showAlert: false };
    case 'GET_EXPS_SUCCESS':
      return {
        ...state,
        isLoading: false,
        experiences: action.payload.experiences,
        totalExps: action.payload.totalExps,
        numOfPages: action.payload.numOfPages,
      };
    case 'GET_SINGLE_EXP_BEGIN':
      return { ...state, isLoading: true, showAlert: false };
    case 'GET_SINGLE_EXP_SUCCESS':
      return {
        ...state,
        isLoading: false,
        experience: action.payload.experience,
      };
    case 'SET_EDIT_EXP':
      const experience = state.experiences.find(
        (exp) => exp._id === action.payload.id
      );
      const {
        _id,
        experienceLocation,
        startDate,
        endDate,
        pictures,
        notablePlaces,
        journalEntry,
      } = experience;
      return {
        ...state,
        isEditing: true,
        editExpId: _id,
        experienceLocation,
        startDate,
        endDate,
        pictures,
        notablePlaces,
        journalEntry,
      };
    case 'DELETE_EXP_BEGIN':
      return { ...state, isLoading: true };
    case 'EDIT_EXP_BEGIN':
      return { ...state, isLoading: true };
    case 'EDIT_EXP_SUCCESS':
      return {
        ...state,
        isLoading: false,
        showAlert: true,
        alertType: 'success',
        alertText: 'Experience updated!',
      };
    case 'EDIT_EXP_ERROR':
      return {
        ...state,
        isLoading: false,
        showAlert: true,
        alertType: 'danger',
        alertText: action.payload.msg,
      };
    case 'SHOW_STATS_BEGIN':
      return { ...state, isLoading: true, showAlert: false };
    case 'SHOW_STATS_SUCCESS':
      return {
        ...state,
        isLoading: false,
        stats: action.payload.stats,
      };
    case 'CLEAR_FILTERS':
      return {
        ...state,
        search: '',
        sort: 'latest',
      };
    case 'CHANGE_PAGE':
      return { ...state, page: action.payload.page };
    default:
      throw new Error('No such action: ', action.type);
  }
};

export default reducer;
