import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";

function Login() {
    const [email, setEmail] = useState("");
    const dispatch = useDispatch();

    const handleLogin = () => {
        if (!email.trim()) return;

        dispatch(login({ email }));
        setEmail("");
    };

    return (
        <div>
            <h2>Login</h2>

            <input
                aria-label="email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={handleLogin}>
                Daxil ol
            </button>
        </div>
    );
}

export default Login;