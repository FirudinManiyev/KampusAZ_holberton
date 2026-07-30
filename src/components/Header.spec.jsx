import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import authReducer, { login } from "../features/auth/authSlice";
import coursesReducer from "../features/courses/coursesSlice";
import notificationsReducer from "../features/notifications/notificationsSlice";

import Header from "./Header";

function createStore() {
    return configureStore({
        reducer: {
            auth: authReducer,
            courses: coursesReducer,
            notifications: notificationsReducer,
        },
    });
}

describe("Header", () => {
    test("logout button works", () => {
        const store = createStore();

        store.dispatch(
            login({
                email: "test@test.com",
            })
        );

        render(
            <Provider store={store}>
                <Header />
            </Provider>
        );

        fireEvent.click(screen.getByText("Çıxış"));

        expect(store.getState().auth.isLoggedIn).toBe(false);
    });
});