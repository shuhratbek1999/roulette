/// Routes for anonymus users
import ForgotPassword from "./ForgotPassword";
import Login from "./Login";

const authRoutes = [
  {
    path: "/auth/login",
    element: <Login />,
  },

  {
    path: "/auth/register",
    element: <ForgotPassword />,
  },

  {
    path: "/auth/forgot-password",
    element: <ForgotPassword />,
  },
];

export default authRoutes;
