import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import coursesReducer, {
    setCourses,
} from "../features/courses/coursesSlice";
import notificationsReducer from "../features/notifications/notificationsSlice";

import CourseList from "./CourseList";

function createStore() {
    return configureStore({
        reducer: {
            auth: authReducer,
            courses: coursesReducer,
            notifications: notificationsReducer,
        },
    });
}

describe("CourseList", () => {
    test("select course", () => {
        const store = createStore();

        store.dispatch(
            setCourses([
                {
                    id: 1,
                    name: "React",
                },
            ])
        );

        render(
            <Provider store={store}>
                <CourseList />
            </Provider>
        );

        fireEvent.click(screen.getByRole("checkbox"));

        expect(
            store.getState().courses.courses[0].isSelected
        ).toBe(true);
    });
});