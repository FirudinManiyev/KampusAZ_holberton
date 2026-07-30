import authReducer, { login, logout } from "./authSlice";

describe("authSlice", () => {
    test("should return initial state", () => {
        expect(authReducer(undefined, { type: "" })).toEqual({
            isLoggedIn: false,
            user: null,
        });
    });

    test("should login user", () => {
        const user = {
            email: "aysel@holberton.az",
        };

        const state = authReducer(undefined, login(user));

        expect(state).toEqual({
            isLoggedIn: true,
            user,
        });
    });

    test("should logout user", () => {
        const initial = {
            isLoggedIn: true,
            user: {
                email: "aysel@holberton.az",
            },
        };

        const state = authReducer(initial, logout());

        expect(state).toEqual({
            isLoggedIn: false,
            user: null,
        });
    });
});