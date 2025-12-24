/// Routes for anonymus users
import ForgotPassword from "./ForgotPassword";
import Login from "./Login";
import Register from "./Register";

const authRoutes = [
  {
    path: "/auth/login",
    element: <Login />,
  },

  {
    path: "/auth/register",
    element: <Register />,
  },

  {
    path: "/auth/forgot-password",
    element: <ForgotPassword />,
  },
];

export default authRoutes;
