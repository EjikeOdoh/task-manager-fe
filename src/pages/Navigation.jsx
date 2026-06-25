import { Route, Routes } from "react-router";
import Dashboard from "./Dashboard";
import Login from "./Login";
import Register from "./Register";
import NotFound from "./NotFound";

export default function Navigation() {
    return (
        <Routes>
            <Route
                index
                element={<Login />}
            />
            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/login"
                element={<Login />}
            />
            <Route
                path="/dashboard"
                element={<Dashboard />}
            />
            <Route
                path="/*"
                element={<NotFound />}
            />
        </Routes>
    )
}