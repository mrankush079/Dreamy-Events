import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import addManagerReducer from './managerSlice';

const store = configureStore({
    reducer: {
        authUserInfo: authReducer,
        managerInfo: addManagerReducer

    },
});

export default store;



