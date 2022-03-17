import React, { useReducer, useContext } from 'react';
import axios from 'axios';

import {
  CLEAR_ALERT,
  DISPLAY_ALERT,
  SETUP_USER_BEGIN,
  SETUP_USER_ERROR,
  SETUP_USER_SUCCESS,
  TOGGLE_SIDEBAR,
  LOGOUT_USER,
  UPDATE_USER_BEGIN,
  UPDATE_USER_SUCCESS,
  UPDATE_USER_ERROR,
  HANDLE_CHANGE,
  CLEAR_VALUES,
  CREATE_EXP_BEGIN,
  CREATE_EXP_SUCCESS,
  CREATE_EXP_ERROR,
  GET_EXPS_BEGIN,
  GET_EXPS_SUCCESS,
  GET_SINGLE_EXP_BEGIN,
  GET_SINGLE_EXP_SUCCESS,
  SET_EDIT_EXP,
  DELETE_EXP_BEGIN,
  EDIT_EXP_BEGIN,
  EDIT_EXP_SUCCESS,
  EDIT_EXP_ERROR,
  SHOW_STATS_BEGIN,
  SHOW_STATS_SUCCESS,
  CLEAR_FILTERS,
  CHANGE_PAGE,
} from './actions';
import reducer from './reducer';

const token = localStorage.getItem('token');
const user = localStorage.getItem('user');
const userLocation = localStorage.getItem('location');

const initialState = {
  isLoading: false,
  showAlert: false,
  alertText: '',
  alertType: '',
  user: user ? JSON.parse(user) : null,
  token: token,
  isEditing: false,
  editExpId: '',
  userLocation: userLocation || '',
  showSidebar: false,
  experienceLocation: userLocation || '',
  startDate: '',
  endDate: '',
  pictures: [],
  notablePlaces: [],
  journalEntry: '',
  experience: {},
  experiences: [],
  totalExps: 0,
  numOfPages: 1,
  page: 1,
  stats: {},
  search: '',
  sort: 'latest',
  sortOptions: ['latest', 'oldest', 'a-z', 'z-a'],
};

const AppContext = React.createContext();

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // axios
  const authFetch = axios.create({
    baseURL: '/api/v1',
  });

  // Request
  authFetch.interceptors.request.use(
    (config) => {
      config.headers.common['Authorization'] = `Bearer ${state.token}`;
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response
  authFetch.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      console.log(error.response);
      if (error.response.status === 401) {
        logoutUser();
      }
      return Promise.reject(error);
    }
  );

  const displayAlert = () => {
    dispatch({ type: DISPLAY_ALERT });
    clearAlert();
  };

  const clearAlert = () => {
    setTimeout(() => {
      dispatch({ type: CLEAR_ALERT });
    }, 3000);
  };

  const addUserToLocalStorage = ({ user, token, location }) => {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    localStorage.setItem('location', location);
  };

  const removeUserFromLocalStorage = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('location');
  };

  const setupUser = async ({ currentUser, endpoint, alertText }) => {
    dispatch({ type: SETUP_USER_BEGIN });
    try {
      const { data } = await axios.post(
        `/api/v1/auth/${endpoint}`,
        currentUser
      );

      const { user, token, location } = data;
      dispatch({
        type: SETUP_USER_SUCCESS,
        payload: { user, token, location, alertText },
      });

      addUserToLocalStorage({ user, token, location });
    } catch (err) {
      dispatch({
        type: SETUP_USER_ERROR,
        payload: { msg: err.response.data.msg },
      });
    }
    clearAlert();
  };

  const toggleSidebar = () => {
    dispatch({ type: TOGGLE_SIDEBAR });
  };

  const logoutUser = () => {
    dispatch({ type: LOGOUT_USER });
    removeUserFromLocalStorage();
  };

  const updateUser = async (currentUser) => {
    dispatch({ type: UPDATE_USER_BEGIN });
    try {
      const { data } = await authFetch.patch('/auth/updateUser', currentUser);

      const { user, location, token } = data;
      dispatch({
        type: UPDATE_USER_SUCCESS,
        payload: { user, location, token },
      });
      addUserToLocalStorage({ user, location, token });
    } catch (err) {
      if (err.response.status !== 401) {
        dispatch({
          type: UPDATE_USER_ERROR,
          payload: { msg: err.response.data.msg },
        });
      }
    }
    clearAlert();
  };

  const handleChange = ({ value, name }) => {
    dispatch({ type: HANDLE_CHANGE, payload: { name, value } });
  };

  const clearValues = () => {
    dispatch({ type: CLEAR_VALUES });
  };

  const createExp = async () => {
    dispatch({ type: CREATE_EXP_BEGIN });
    try {
      const {
        experienceLocation,
        startDate,
        endDate,
        pictures,
        notablePlaces,
        journalEntry,
      } = state;

      await authFetch.post('/experiences', {
        experienceLocation,
        startDate,
        endDate,
        pictures,
        notablePlaces,
        journalEntry,
      });

      dispatch({ type: CREATE_EXP_SUCCESS });
      dispatch({ type: CLEAR_VALUES });
    } catch (err) {
      if (err.response.status === 401) return;
      dispatch({
        type: CREATE_EXP_ERROR,
        payload: { msg: err.response.data.msg },
      });
    }
    clearAlert();
  };

  const getExps = async () => {
    const { page, search, sort } = state;

    let url = `/experiences?page=${page}&sort=${sort}`;
    if (search) url = url + `&search=${search}`;

    dispatch({ type: GET_EXPS_BEGIN });
    try {
      const { data } = await authFetch(url);
      const { experiences, totalExps, numOfPages } = data;
      dispatch({
        type: GET_EXPS_SUCCESS,
        payload: { experiences, totalExps, numOfPages },
      });
    } catch (err) {
      console.log(err.response);
      logoutUser();
    }
    clearAlert();
  };

  const getSingleExp = async (id) => {
    let url = `/experiences/${id}`;

    dispatch({ type: GET_SINGLE_EXP_BEGIN });
    try {
      const { data } = await authFetch(url);
      const { experience } = data;
      dispatch({
        type: GET_SINGLE_EXP_SUCCESS,
        payload: {
          experience,
        },
      });
    } catch (error) {
      console.log(error.response);
      // logoutUser();
    }
    clearAlert();
  };

  const setEditExp = (id) => {
    dispatch({ type: SET_EDIT_EXP, payload: { id } });
  };
  const editExp = async () => {
    dispatch({ type: EDIT_EXP_BEGIN });
    try {
      const {
        experienceLocation,
        startDate,
        endDate,
        pictures,
        notablePlaces,
        journalEntry,
      } = state;

      await authFetch.patch(`/experiences/${state.editExpId}`, {
        experienceLocation,
        startDate,
        endDate,
        pictures,
        notablePlaces,
        journalEntry,
      });

      dispatch({ type: EDIT_EXP_SUCCESS });
      dispatch({ type: CLEAR_VALUES });
    } catch (err) {
      if (err.response.status === 401) return;
      dispatch({
        type: EDIT_EXP_ERROR,
        payload: { msg: err.response.data.msg },
      });
    }
    clearAlert();
  };

  const deleteExp = async (expId) => {
    dispatch({ type: DELETE_EXP_BEGIN });
    try {
      await authFetch.delete(`/experiences/${expId}`);
      getExps();
    } catch (err) {
      console.log(err.response);
      logoutUser();
    }
  };

  const showStats = async () => {
    dispatch({ type: SHOW_STATS_BEGIN });
    try {
      const { data } = await authFetch('/experiences/stats');
      dispatch({
        type: SHOW_STATS_SUCCESS,
        payload: {
          stats: data.defaultStats,
        },
      });
    } catch (err) {
      console.log(err.response);
      logoutUser();
    }

    clearAlert();
  };

  const clearFilters = () => {
    dispatch({ type: CLEAR_FILTERS });
  };

  const changePage = (page) => {
    dispatch({ type: CHANGE_PAGE, payload: { page } });
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        displayAlert,
        clearAlert,
        setupUser,
        toggleSidebar,
        logoutUser,
        updateUser,
        handleChange,
        clearValues,
        createExp,
        getExps,
        getSingleExp,
        setEditExp,
        editExp,
        deleteExp,
        showStats,
        clearFilters,
        changePage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

const useAppContext = () => {
  return useContext(AppContext);
};

export { AppProvider, initialState, useAppContext };
