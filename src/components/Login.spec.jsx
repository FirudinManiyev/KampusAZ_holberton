import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";

import store from "../app/store";
import Login from "./Login";

describe("Login", () => {
    test("dispatch login action", () => {
        render(
            <Provider store={store}>
                <Login />
            </Provider>
        );

        fireEvent.change(screen.getByLabelText("email"), {
            target: {
                value: "aysel@holberton.az",
            },
        });

        fireEvent.click(screen.getByText("Daxil ol"));

        expect(store.getState().auth.isLoggedIn).toBe(true);

        expect(store.getState().auth.user).toEqual({
            email: "aysel@holberton.az",
        });
    });
});