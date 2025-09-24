import Booking from "./Booking";
import Companies from "./Companies";
import Dashboard from "./Dashboard";
import Logs from "./Logs/index.jsx";
import Rooms from "./Rooms";
import Settings from "./Settings";
import TelegramNews from "./TelegramNews";

const mainRoutes = [
  {
    path: "/main/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/main/rooms",
    element: <Rooms />,
  },
  {
    path: "/main/booking",
    element: <Booking />,
  },
  {
    path: "/main/companies",
    element: <Companies />,
  },
  {
    path: "/main/logs",
    element: <Logs />,
  },
  {
    path: "/main/telegramNews",
    element: <TelegramNews />,
  },
  {
    path: "/main/settings",
    element: <Settings />,
  },
];

export default mainRoutes;
