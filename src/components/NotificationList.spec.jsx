import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import coursesReducer from "../features/courses/coursesSlice";
import notificationsReducer, {
    setNotifications,
} from "../features/notifications/notificationsSlice";

import NotificationList from "./NotificationList";

describe("NotificationList", () => {
    function createStore() {
        return configureStore({
            reducer: {
                auth: authReducer,
                courses: coursesReducer,
                notifications: notificationsReducer,
            },
        });
    }

    test("shows empty message", () => {
        const store = createStore();

        render(
            <Provider store={store}>
                <NotificationList />
            </Provider>
        );

        expect(screen.getByText("Bildiriş yoxdur")).toBeInTheDocument();
    });

    test("renders notifications", () => {
        const store = createStore();

        store.dispatch(
            setNotifications([
                {
                    id: 1,
                    value: "React tapşırığı",
                    isRead: false,
                },
            ])
        );

        render(
            <Provider store={store}>
                <NotificationList />
            </Provider>
        );

        expect(screen.getByText("React tapşırığı")).toBeInTheDocument();
    });

    test("marks notification as read", () => {
        const store = createStore();

        store.dispatch(
            setNotifications([
                {
                    id: 1,
                    value: "Redux tapşırığı",
                    isRead: false,
                },
            ])
        );

        render(
            <Provider store={store}>
                <NotificationList />
            </Provider>
        );

        fireEvent.click(screen.getByText("Redux tapşırığı"));

        expect(store.getState().notifications.notifications[0].isRead).toBe(true);
    });
});