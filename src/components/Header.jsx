import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

function Header() {
    const dispatch = useDispatch();

    const isLoggedIn = useSelector(
        (state) => state.auth.isLoggedIn
    );

    return (
        <header>
            <h1>KampusAZ</h1>

            {isLoggedIn && (
                <button onClick={() => dispatch(logout())}>
                    Çıxış
                </button>
            )}
        </header>
    );
}

export default Header;