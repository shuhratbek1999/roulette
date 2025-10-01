import BlogsPage from "./Blogs";
import BlogFormPage from "./Blogs/BlogFormPage";
import Booking from "./Booking";
import Companies from "./Companies";
import Dashboard from "./Dashboard";
import HallPage from "./HallCards";
import HallFormPage from "./HallCards/HallFormPage";
import PartnersPage from "./Partners";
import ReviewPage from "./Reviews";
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
  // Blog page
  {
    path: "/main/blogs",
    element: <BlogsPage />,
  },
  {
    path: "/main/blogs/new",
    element: <BlogFormPage />,
  },
  {
    path: "/main/blogs/edit/:id",
    element: <BlogFormPage />,
  },
  // Hall page
  {
    path: "/main/hall",
    element: <HallPage />,
  },
  {
    path: "/main/hall/form",
    element: <HallFormPage />,
  },
  {
    path: "/main/hall/edit/:id",
    element: <HallFormPage />,
  },
  {
    path: "/main/partners",
    element: <PartnersPage />,
  },
  {
    path: "/main/reviews",
    element: <ReviewPage />,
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
