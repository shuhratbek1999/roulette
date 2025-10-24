import { SettingOutlined } from "@ant-design/icons";
import Dashboard from "./main/Dashboard";
import UserPage from "./main/UsersPage";
import UserFormPage from "./main/UsersPage/UserFormPage";
import Rooms from "./main/Rooms";
import RoomFormPage from "./main/Rooms/RoomFormPage";
import RoomTypePage from "./main/RoomType";
import Booking from "./main/Booking";
import BookingFormPage from "./main/Booking/BookingFormPage";
import Clients from "./main/Clients";
import BlogsPage from "./main/Blogs";
import BlogFormPage from "./main/Blogs/BlogFormPage";
import PartnersPage from "./main/Partners";
import PartnersFormPage from "./main/Partners/PartnersFormPage";
import ReviewPage from "./main/Reviews";
import CasesPage from "./main/Cases";
import VacanciesPage from "./main/Vacancies";
import VacanciesLeads from "./main/VacanciesLeads";
import VacanciesFormPage from "./main/Vacancies/VacanciesForm";
import RoomsLeads from "./main/RoomsLeads";
import CallBack from "./main/CallBack";
import LogsPage from "./main/LogsPage";
import ServicesPage from "./main/ServicesPage";
import ServicesFormPage from "./main/ServicesPage/UserFormPage";
import HallFormPage from "./main/RoomType/HallFormPage.jsx";

const RoleTypes = {
  superadmin: "superadmin",
  sales_manager: "sales_manager",
  service_manager: "service_manager",
};

const menuItems = [
  {
    key: "Dashboard",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        height="22"
        width="22"
        viewBox="0 0 640 640"
      >
        <path
          fill="#ffffff"
          d="M128 128C128 110.3 113.7 96 96 96C78.3 96 64 110.3 64 128L64 464C64 508.2 99.8 544 144 544L544 544C561.7 544 576 529.7 576 512C576 494.3 561.7 480 544 480L144 480C135.2 480 128 472.8 128 464L128 128zM534.6 214.6C547.1 202.1 547.1 181.8 534.6 169.3C522.1 156.8 501.8 156.8 489.3 169.3L384 274.7L326.6 217.4C314.1 204.9 293.8 204.9 281.3 217.4L185.3 313.4C172.8 325.9 172.8 346.2 185.3 358.7C197.8 371.2 218.1 371.2 230.6 358.7L304 285.3L361.4 342.7C373.9 355.2 394.2 355.2 406.7 342.7L534.7 214.7z"
        />
      </svg>
    ),
    path: "/main/dashboard",
    messageId: "Dashboard",
    hasPermission: [
      RoleTypes.superadmin,
      RoleTypes.sales_manager,
      RoleTypes.service_manager,
    ],
    element: <Dashboard />,
    inSidebar: true,
  },
  // Users
  {
    key: "Users",
    icon: (
      <svg
        width="22px"
        height="22px"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path
            d="M20 18L17 18M17 18L14 18M17 18V15M17 18V21M11 21H4C4 17.134 7.13401 14 11 14C11.695 14 12.3663 14.1013 13 14.2899M15 7C15 9.20914 13.2091 11 11 11C8.79086 11 7 9.20914 7 7C7 4.79086 8.79086 3 11 3C13.2091 3 15 4.79086 15 7Z"
            stroke="#FFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>{" "}
        </g>
      </svg>
    ),
    path: "/main/users",
    messageId: "Users",
    hasPermission: [RoleTypes.superadmin],
    element: <UserPage />,
    inSidebar: true,
  },
  {
    key: "User form",
    path: "/main/users/form",
    messageId: "User form",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin],
    element: <UserFormPage />,
  },
  {
    key: "User edit",
    path: "/main/users/edit/:id",
    messageId: "User edit",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin],
    element: <UserFormPage />,
  },
  // Booking
  {
    key: "Booking",
    icon: (
      <svg
        width="20px"
        height="20px"
        viewBox="0 0 1024 1024"
        className="icon"
        version="1.1"
        xmlns="http://www.w3.org/2000/svg"
        fill="#FFF"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <path
            d="M484 1008.8H480c-33.6-1.6-63.2-25.6-72-59.2-10.4-40 10.4-80.8 49.6-95.2 8.8-3.2 18.4-4.8 27.2-4.8 30.4 0 58.4 17.6 71.2 44.8 3.2 6.4 7.2 7.2 9.6 7.2h3.2c135.2-22.4 235.2-96 297.6-218.4 0.8-0.8 0.8-2.4 1.6-4l2.4-6.4-7.2 0.8-4.8 0.8c-3.2 0-4.8 0.8-7.2 0.8h-6.4c-59.2 0-107.2-48-107.2-107.2V457.6c0-59.2 48-107.2 107.2-107.2h6.4c7.2 0 13.6 2.4 20.8 4 3.2 0.8 7.2 1.6 10.4 2.4l2.4 0.8 6.4 2.4-1.6-7.2C856 212 718.4 68 522.4 63.2H512c-200 0-341.6 144.8-378.4 288l-1.6 6.4 6.4-1.6c2.4-0.8 4.8-0.8 7.2-1.6 5.6-1.6 10.4-3.2 16-4 5.6-0.8 12-1.6 17.6-1.6 50.4 0 96.8 38.4 104.8 88 0.8 6.4 1.6 14.4 1.6 22.4v108c0 52-34.4 94.4-85.6 105.6-7.2 1.6-14.4 2.4-21.6 2.4-52 0-96.8-38.4-105.6-88.8-0.8-7.2-1.6-12.8-1.6-18.4v-32c0-28-0.8-56.8 0-84.8 3.2-140.8 61.6-256.8 172-344 55.2-44 120-72 192-84.8 35.2-6.4 72-8.8 107.2-5.6 5.6 0.8 12 0.8 17.6 1.6 62.4 6.4 120.8 25.6 172.8 56.8 104.8 61.6 173.6 152.8 205.6 269.6 9.6 34.4 14.4 71.2 14.4 109.6V567.2c0 16.8-4 32.8-11.2 49.6-2.4 4.8-4 10.4-4.8 16-0.8 1.6-0.8 4-1.6 5.6-46.4 156-174.4 273.6-333.6 306.4-9.6 1.6-20 4-32.8 5.6-6.4 0.8-8 4.8-9.6 8-12.8 29.6-41.6 50.4-75.2 50.4z m362.4-612h-6.4c-31.2 3.2-53.6 28.8-53.6 59.2V567.2c0 4.8 0.8 9.6 1.6 14.4 6.4 27.2 30.4 46.4 57.6 46.4 2.4 0 4.8 0 7.2-0.8 31.2-4 53.6-28.8 53.6-59.2V456.8c0-4.8-0.8-9.6-1.6-13.6-7.2-27.2-31.2-46.4-58.4-46.4z m-668 0c-33.6 0-59.2 26.4-59.2 60v109.6c0 4.8 0.8 9.6 1.6 13.6 6.4 27.2 30.4 46.4 57.6 46.4h6.4c31.2-3.2 53.6-28.8 53.6-59.2V456.8c-0.8-33.6-26.4-60-60-60z"
            fill="#FFFF"
          ></path>
        </g>
      </svg>
    ),
    path: "/main/booking",
    messageId: "Booking",
    hasPermission: [
      RoleTypes.superadmin,
      RoleTypes.sales_manager,
      RoleTypes.service_manager,
    ],
    element: <Booking />,
    inSidebar: true,
  },
  {
    key: "Booking form",
    path: "/main/booking/form",
    messageId: "Booking form",
    inSidebar: false,
    hasPermission: [
      RoleTypes.superadmin,
      RoleTypes.sales_manager,
      RoleTypes.service_manager,
    ],
    element: <BookingFormPage />,
  },
  {
    key: "Booking edit",
    path: "/main/booking/edit/:id",
    messageId: "Booking edit",
    inSidebar: false,
    hasPermission: [
      RoleTypes.superadmin,
      RoleTypes.sales_manager,
      RoleTypes.service_manager,
    ],
    element: <BookingFormPage />,
  },

  // Leads
  {
    key: "callback",
    icon: (
      <svg
        width="22px"
        height="22px"
        viewBox="0 0 24 24"
        fill="#FFF"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path
            d="M17 12C19.7614 12 22 9.76142 22 7C22 4.23858 19.7614 2 17 2C14.2386 2 12 4.23858 12 7C12 7.79984 12.1878 8.55582 12.5217 9.22624C12.6105 9.4044 12.64 9.60803 12.5886 9.80031L12.2908 10.9133C12.1615 11.3965 12.6035 11.8385 13.0867 11.7092L14.1997 11.4114C14.392 11.36 14.5956 11.3895 14.7738 11.4783C15.4442 11.8122 16.2002 12 17 12Z"
            stroke="#FFF"
            strokeWidth="1.5"
          ></path>{" "}
          <path
            d="M17 9L17 5M19 7L15 7"
            stroke="#1C274C"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <path
            d="M14.1007 16.0272L13.5569 15.5107L14.1007 16.0272ZM14.5562 15.5477L15.1 16.0642H15.1L14.5562 15.5477ZM16.9728 15.2123L16.5987 15.8623H16.5987L16.9728 15.2123ZM18.8833 16.312L18.5092 16.962L18.8833 16.312ZM19.4217 19.7584L19.9655 20.2749L19.4217 19.7584ZM18.0011 21.254L17.4573 20.7375L18.0011 21.254ZM16.6763 21.9631L16.7499 22.7095L16.6763 21.9631ZM6.81536 17.4752L7.35915 16.9587L6.81536 17.4752ZM2.00289 7.96594L1.25397 8.00613L1.25397 8.00613L2.00289 7.96594ZM8.47752 9.50311L9.02131 10.0196H9.02131L8.47752 9.50311ZM8.63424 6.6931L9.24664 6.26012L8.63424 6.6931ZM7.37326 4.90961L6.76086 5.3426V5.3426L7.37326 4.90961ZM4.26145 4.60864L4.80524 5.12516L4.26145 4.60864ZM2.69185 6.26114L2.14806 5.74462L2.14806 5.74462L2.69185 6.26114ZM10.0631 14.0559L10.6069 13.5394L10.0631 14.0559ZM14.6445 16.5437L15.1 16.0642L14.0124 15.0312L13.5569 15.5107L14.6445 16.5437ZM16.5987 15.8623L18.5092 16.962L19.2575 15.662L17.347 14.5623L16.5987 15.8623ZM18.8779 19.2419L17.4573 20.7375L18.5449 21.7705L19.9655 20.2749L18.8779 19.2419ZM16.6026 21.2167C15.1676 21.3584 11.4233 21.2375 7.35915 16.9587L6.27157 17.9917C10.7009 22.655 14.9261 22.8895 16.7499 22.7095L16.6026 21.2167ZM7.35915 16.9587C3.48303 12.8778 2.83285 9.43556 2.75181 7.92574L1.25397 8.00613C1.35322 9.85536 2.1384 13.6403 6.27157 17.9917L7.35915 16.9587ZM8.7345 10.3216L9.02131 10.0196L7.93372 8.9866L7.64691 9.28856L8.7345 10.3216ZM9.24664 6.26012L7.98565 4.47663L6.76086 5.3426L8.02185 7.12608L9.24664 6.26012ZM3.71766 4.09213L2.14806 5.74462L3.23564 6.77765L4.80524 5.12516L3.71766 4.09213ZM8.1907 9.80507C7.64691 9.28856 7.64622 9.28929 7.64552 9.29002C7.64528 9.29028 7.64458 9.29102 7.64411 9.29152C7.64316 9.29254 7.64219 9.29357 7.64121 9.29463C7.63924 9.29675 7.6372 9.29896 7.6351 9.30127C7.63091 9.30588 7.62646 9.31087 7.62178 9.31625C7.61243 9.32701 7.60215 9.33931 7.59116 9.3532C7.56918 9.38098 7.54431 9.41512 7.51822 9.45588C7.46591 9.53764 7.40917 9.64531 7.36112 9.78033C7.26342 10.0549 7.21018 10.4185 7.27671 10.8726C7.40742 11.7647 7.99198 12.9644 9.51933 14.5724L10.6069 13.5394C9.17926 12.0363 8.82761 11.1106 8.76086 10.6551C8.72866 10.4354 8.76138 10.3196 8.77432 10.2832C8.78159 10.2628 8.78635 10.2571 8.78169 10.2644C8.77944 10.2679 8.77494 10.2745 8.76738 10.2841C8.76359 10.2888 8.75904 10.2944 8.7536 10.3006C8.75088 10.3038 8.74793 10.3071 8.74476 10.3106C8.74317 10.3123 8.74152 10.3141 8.73981 10.3159C8.73896 10.3169 8.73809 10.3178 8.7372 10.3187C8.73676 10.3192 8.73608 10.3199 8.73586 10.3202C8.73518 10.3209 8.7345 10.3216 8.1907 9.80507ZM9.51933 14.5724C11.0422 16.1757 12.1923 16.806 13.0698 16.9485C13.5201 17.0216 13.8846 16.9632 14.1606 16.8544C14.2955 16.8012 14.4022 16.7387 14.4823 16.6819C14.5223 16.6535 14.5556 16.6266 14.5824 16.6031C14.5959 16.5913 14.6077 16.5803 14.618 16.5703C14.6232 16.5654 14.628 16.5606 14.6324 16.5562C14.6346 16.554 14.6367 16.5518 14.6387 16.5497C14.6397 16.5487 14.6407 16.5477 14.6417 16.5467C14.6422 16.5462 14.6429 16.5454 14.6431 16.5452C14.6438 16.5444 14.6445 16.5437 14.1007 16.0272C13.5569 15.5107 13.5576 15.51 13.5583 15.5093C13.5585 15.509 13.5592 15.5083 13.5596 15.5078C13.5605 15.5069 13.5614 15.506 13.5623 15.5051C13.5641 15.5033 13.5658 15.5015 13.5674 15.4998C13.5708 15.4965 13.574 15.4933 13.577 15.4904C13.583 15.4846 13.5885 15.4796 13.5933 15.4754C13.6028 15.467 13.6099 15.4616 13.6145 15.4584C13.6239 15.4517 13.6229 15.454 13.6102 15.459C13.5909 15.4666 13.5 15.4987 13.3103 15.4679C12.9077 15.4025 12.0391 15.0472 10.6069 13.5394L9.51933 14.5724ZM7.98565 4.47663C6.97206 3.04305 4.94384 2.80119 3.71766 4.09213L4.80524 5.12516C5.32808 4.57471 6.24851 4.61795 6.76086 5.3426L7.98565 4.47663ZM2.75181 7.92574C2.73038 7.52644 2.90425 7.12654 3.23564 6.77765L2.14806 5.74462C1.61221 6.30877 1.20493 7.09246 1.25397 8.00613L2.75181 7.92574ZM17.4573 20.7375C17.1783 21.0313 16.8864 21.1887 16.6026 21.2167L16.7499 22.7095C17.497 22.6357 18.1016 22.2373 18.5449 21.7705L17.4573 20.7375ZM9.02131 10.0196C9.98889 9.00095 10.0574 7.40678 9.24664 6.26012L8.02185 7.12608C8.44399 7.72315 8.37926 8.51753 7.93372 8.9866L9.02131 10.0196ZM18.5092 16.962C19.33 17.4345 19.4907 18.5968 18.8779 19.2419L19.9655 20.2749C21.2704 18.901 20.8904 16.6019 19.2575 15.662L18.5092 16.962ZM15.1 16.0642C15.4854 15.6584 16.086 15.5672 16.5987 15.8623L17.347 14.5623C16.2485 13.93 14.8861 14.1113 14.0124 15.0312L15.1 16.0642Z"
            fill="#FFF"
          ></path>{" "}
        </g>
      </svg>
    ),
    path: "/main/callback",
    messageId: "Call Back",
    hasPermission: [
      RoleTypes.superadmin,
      RoleTypes.sales_manager,
      RoleTypes.service_manager,
    ],
    element: <CallBack />,
    inSidebar: true,
  },
  {
    key: "vacanciesLeads",
    icon: (
      <svg
        width="22px"
        height="22px"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path
            d="M2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12"
            stroke="#FFF"
            strokeWidth="1.5"
          ></path>{" "}
          <path
            d="M2 14C2 11.1997 2 9.79961 2.54497 8.73005C3.02433 7.78924 3.78924 7.02433 4.73005 6.54497C5.79961 6 7.19974 6 10 6H14C16.8003 6 18.2004 6 19.27 6.54497C20.2108 7.02433 20.9757 7.78924 21.455 8.73005C22 9.79961 22 11.1997 22 14C22 16.8003 22 18.2004 21.455 19.27C20.9757 20.2108 20.2108 20.9757 19.27 21.455C18.2004 22 16.8003 22 14 22H10C7.19974 22 5.79961 22 4.73005 21.455C3.78924 20.9757 3.02433 20.2108 2.54497 19.27C2 18.2004 2 16.8003 2 14Z"
            stroke="#FFF"
            strokeWidth="1.5"
          ></path>{" "}
          <path
            d="M12 11L12 17M12 17L14.5 14.5M12 17L9.5 14.5"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          ></path>{" "}
        </g>
      </svg>
    ),
    path: "/main/vacancies-leads",
    messageId: "Vacancies Leads",
    hasPermission: [
      RoleTypes.superadmin,
      RoleTypes.sales_manager,
      RoleTypes.service_manager,
    ],
    element: <VacanciesLeads />,
    inSidebar: true,
  },
  {
    key: "roomLeads",
    icon: (
      <svg
        width="22px"
        height="22px"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path
            d="M15 14L12 14M12 14L9 14M12 14L12 11M12 14L12 17"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <path
            d="M22 12.2039V13.725C22 17.6258 22 19.5763 20.8284 20.7881C19.6569 22 17.7712 22 14 22H10C6.22876 22 4.34315 22 3.17157 20.7881C2 19.5763 2 17.6258 2 13.725V12.2039C2 9.91549 2 8.77128 2.5192 7.82274C3.0384 6.87421 3.98695 6.28551 5.88403 5.10813L7.88403 3.86687C9.88939 2.62229 10.8921 2 12 2C13.1079 2 14.1106 2.62229 16.116 3.86687L18.116 5.10812C20.0131 6.28551 20.9616 6.87421 21.4808 7.82274"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
        </g>
      </svg>
    ),
    path: "/main/rooms-leads",
    messageId: "Rooms Leads",
    hasPermission: [
      RoleTypes.superadmin,
      RoleTypes.sales_manager,
      RoleTypes.service_manager,
    ],
    element: <RoomsLeads />,
    inSidebar: true,
  },
  // Rooms
  {
    key: "Rooms",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7.49957 18.3333L7.2907 15.4093C7.17841 13.8372 8.42349 12.5 9.99957 12.5C11.5756 12.5 12.8207 13.8372 12.7084 15.4093L12.4996 18.3333"
          stroke="white"
          strokeWidth="1.25"
        />
        <path
          d="M1.95962 11.011C1.66544 9.09671 1.51834 8.13953 1.88026 7.29098C2.24218 6.44244 3.04515 5.86186 4.65108 4.70072L5.85095 3.83317C7.8487 2.38873 8.84758 1.6665 10.0001 1.6665C11.1527 1.6665 12.1516 2.38873 14.1493 3.83317L15.3492 4.70072C16.9551 5.86186 17.7581 6.44244 18.12 7.29098C18.4819 8.13953 18.3348 9.0967 18.0406 11.011L17.7898 12.6435C17.3727 15.3573 17.1642 16.7142 16.191 17.5237C15.2177 18.3332 13.7948 18.3332 10.9491 18.3332H9.05111C6.2054 18.3332 4.78255 18.3332 3.80929 17.5237C2.83604 16.7142 2.62752 15.3573 2.21048 12.6435L1.95962 11.011Z"
          stroke="white"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      </svg>
    ),
    path: "/main/rooms",
    messageId: "Rooms",
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <Rooms />,
    inSidebar: true,
  },
  {
    key: "Rooms form",
    path: "/main/rooms/form",
    messageId: "Rooms form",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <RoomFormPage />,
  },
  {
    key: "Rooms edit",
    path: "/main/rooms/edit/:id",
    messageId: "Rooms edit",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <RoomFormPage />,
  },
  {
    key: "Halls",
    icon: (
      <svg
        width="22px"
        height="22px"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path
            d="M22 22L2 22"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <path
            d="M17 22V6C17 4.11438 17 3.17157 16.4142 2.58579C15.8284 2 14.8856 2 13 2H11C9.11438 2 8.17157 2 7.58579 2.58579C7 3.17157 7 4.11438 7 6V22"
            stroke="#FFF"
            strokeWidth="1.5"
          ></path>{" "}
          <path
            opacity="0.5"
            d="M21 22V8.5C21 7.09554 21 6.39331 20.6629 5.88886C20.517 5.67048 20.3295 5.48298 20.1111 5.33706C19.6067 5 18.9045 5 17.5 5"
            stroke="#FFF"
            strokeWidth="1.5"
          ></path>{" "}
          <path
            opacity="0.5"
            d="M3 22V8.5C3 7.09554 3 6.39331 3.33706 5.88886C3.48298 5.67048 3.67048 5.48298 3.88886 5.33706C4.39331 5 5.09554 5 6.5 5"
            stroke="#FFF"
            strokeWidth="1.5"
          ></path>{" "}
          <path
            d="M12 22V19"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <path
            opacity="0.5"
            d="M10 12H14"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <path
            opacity="0.5"
            d="M5.5 11H7"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <path
            opacity="0.5"
            d="M5.5 14H7"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <path
            opacity="0.5"
            d="M17 11H18.5"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <path
            opacity="0.5"
            d="M17 14H18.5"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <path
            opacity="0.5"
            d="M5.5 8H7"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <path
            opacity="0.5"
            d="M17 8H18.5"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <path
            opacity="0.5"
            d="M10 15H14"
            stroke="#FFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          ></path>{" "}
          <circle
            cx="12"
            cy="7"
            r="2"
            stroke="#FFF"
            strokeWidth="1.5"
          ></circle>{" "}
        </g>
      </svg>
    ),
    path: "/main/room-types",
    messageId: "Halls",
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <RoomTypePage />,
    inSidebar: true,
  },
  {
    key: "Hall form",
    path: "/main/room-types/form",
    messageId: "Hall form",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <HallFormPage />,
  },
  {
    key: "Hall edit",
    path: "/main/room-types/edit/:id",
    messageId: "Hall edit",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <HallFormPage />,
  },
  {
    key: "Clients",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zM8 11c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zM8 13c-2.33 0-7 1.17-7 3.5V20h14v-3.5C15 14.17 10.33 13 8 13zM16 13c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V20h6v-3.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    ),
    path: "/main/clients",
    messageId: "Clients",
    hasPermission: [
      RoleTypes.superadmin,
      RoleTypes.sales_manager,
      RoleTypes.service_manager,
    ],
    element: <Clients />,
    inSidebar: true,
  },
  // Blogs
  {
    key: "Blogs",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width="20"
        height="20"
        fill="none"
        stroke="#FFF"
      >
        <polygon
          points="17.8,17 15,17 15,14.2 25.6,3.6 28.4,6.4"
          stroke="#FFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25,10v13c0,1.1-0.9,2-2,2H9c-1.1,0-2-0.9-2-2V9c0-1.1,0.9-2,2-2h13.2"
          stroke="#FFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    path: "/main/blogs",
    messageId: "Blogs",
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <BlogsPage />,
    inSidebar: true,
  },
  {
    key: "Blog form",
    path: "/main/blog/form",
    messageId: "Blog form",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <BlogFormPage />,
  },
  {
    key: "Blog edit",
    path: "/main/blog/edit/:id",
    messageId: "Blog edit",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <BlogFormPage />,
  },

  // Partners
  {
    key: "Partners",
    icon: (
      <svg
        fill="#FFF"
        width="20px"
        height="20px"
        viewBox="0 0 32 32"
        enableBackground="new 0 0 32 32"
        id="Layer_3"
        version="1.1"
        xmlSpace="preserve"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <g>
            {" "}
            <path d="M27.126,15.264C28.241,14.613,29,13.417,29,12.036v-1.571c0-1.477-1.202-2.679-2.679-2.679h-2.643 C22.202,7.786,21,8.987,21,10.464v1.571c0,1.379,0.757,2.573,1.868,3.225c-0.912,0.416-1.674,1.087-2.184,1.945 c-0.506-0.341-1.053-0.632-1.639-0.857C19.632,15.652,20,14.765,20,13.786v-0.888c0-1.716-1.396-3.112-3.112-3.112h-1.775 c-1.716,0-3.112,1.396-3.112,3.112v0.888c0,0.98,0.368,1.866,0.954,2.562c-0.586,0.225-1.133,0.516-1.639,0.857 c-0.51-0.857-1.272-1.528-2.184-1.945C10.243,14.609,11,13.415,11,12.036v-1.571c0-1.477-1.202-2.679-2.679-2.679H5.679 C4.202,7.786,3,8.987,3,10.464v1.571c0,1.382,0.759,2.578,1.874,3.228C3.182,16.043,2,17.706,2,19.643c0,0.552,0.448,1,1,1 s1-0.448,1-1c0-1.576,1.346-2.857,3-2.857c1.222,0,2.32,0.723,2.775,1.773C8.667,19.834,8,21.452,8,23.214c0,0.552,0.448,1,1,1 s1-0.448,1-1c0-2.993,2.691-5.429,6-5.429s6,2.436,6,5.429c0,0.552,0.448,1,1,1s1-0.448,1-1c0-1.762-0.667-3.38-1.775-4.655 c0.455-1.05,1.553-1.773,2.775-1.773c1.654,0,3,1.282,3,2.857c0,0.552,0.448,1,1,1s1-0.448,1-1 C30,17.706,28.818,16.043,27.126,15.264z M5,10.464c0-0.374,0.305-0.679,0.679-0.679h2.643C8.695,9.786,9,10.09,9,10.464v1.571 c0,0.965-0.785,1.75-1.75,1.75h-0.5C5.785,13.786,5,13,5,12.036V10.464z M14,13.786v-0.888c0-0.613,0.499-1.112,1.112-1.112h1.775 c0.613,0,1.112,0.499,1.112,1.112v0.888c0,1.103-0.897,2-2,2S14,14.889,14,13.786z M23,10.464c0-0.374,0.305-0.679,0.679-0.679 h2.643c0.374,0,0.679,0.305,0.679,0.679v1.571c0,0.965-0.785,1.75-1.75,1.75h-0.5c-0.965,0-1.75-0.785-1.75-1.75V10.464z"></path>{" "}
          </g>{" "}
        </g>
      </svg>
    ),
    path: "/main/partners",
    messageId: "Partners",
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <PartnersPage />,
    inSidebar: true,
  },
  {
    key: "Partners form",
    path: "/main/partners/form",
    messageId: "Partners form",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <PartnersFormPage />,
  },
  {
    key: "Partners edit",
    path: "/main/partners/edit/:id",
    messageId: "Partners edit",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <PartnersFormPage />,
  },

  // Reviews
  {
    key: "Reviews",
    icon: (
      <svg
        width="20px"
        height="20px"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15 14.25C13.3431 14.25 12 15.5931 12 17.25C12 18.9069 13.3431 20.25 15 20.25C16.6569 20.25 18 18.9069 18 17.25C18 15.5931 16.6569 14.25 15 14.25ZM10.5 17.25C10.5 14.7647 12.5147 12.75 15 12.75C17.4853 12.75 19.5 14.7647 19.5 17.25C19.5 19.7353 17.4853 21.75 15 21.75C12.5147 21.75 10.5 19.7353 10.5 17.25Z"
            fill="#FFF"
          ></path>{" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15.75 8.25H8.25V6.75H15.75V8.25Z"
            fill="#FFF"
          ></path>{" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15.75 11.25H8.25V9.75H15.75V11.25Z"
            fill="#FFF"
          ></path>{" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5.25 3H16.0607L18.75 5.68934V12H17.25V6.31066L15.4393 4.5H6.75V19.5H9.75V21H5.25V3Z"
            fill="#FFF"
          ></path>{" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.75 14.25H8.25V12.75H9.75V14.25Z"
            fill="#FFF"
          ></path>{" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.5791 16.0854L14.9207 15.4146L15.4634 16.5H16.4999V18H14.5364L13.5791 16.0854Z"
            fill="#FFF"
          ></path>{" "}
        </g>
      </svg>
    ),
    path: "/main/reviews",
    messageId: "Reviews",
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <ReviewPage />,
    inSidebar: true,
  },
  {
    key: "Cases",
    icon: (
      <svg
        width="20px"
        height="20px"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15 14.25C13.3431 14.25 12 15.5931 12 17.25C12 18.9069 13.3431 20.25 15 20.25C16.6569 20.25 18 18.9069 18 17.25C18 15.5931 16.6569 14.25 15 14.25ZM10.5 17.25C10.5 14.7647 12.5147 12.75 15 12.75C17.4853 12.75 19.5 14.7647 19.5 17.25C19.5 19.7353 17.4853 21.75 15 21.75C12.5147 21.75 10.5 19.7353 10.5 17.25Z"
            fill="#FFF"
          ></path>{" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15.75 8.25H8.25V6.75H15.75V8.25Z"
            fill="#FFF"
          ></path>{" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15.75 11.25H8.25V9.75H15.75V11.25Z"
            fill="#FFF"
          ></path>{" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M5.25 3H16.0607L18.75 5.68934V12H17.25V6.31066L15.4393 4.5H6.75V19.5H9.75V21H5.25V3Z"
            fill="#FFF"
          ></path>{" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.75 14.25H8.25V12.75H9.75V14.25Z"
            fill="#FFF"
          ></path>{" "}
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M13.5791 16.0854L14.9207 15.4146L15.4634 16.5H16.4999V18H14.5364L13.5791 16.0854Z"
            fill="#FFF"
          ></path>{" "}
        </g>
      </svg>
    ),
    path: "/main/cases",
    messageId: "Cases",
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <CasesPage />,
    inSidebar: true,
  },
  // Vacancies
  {
    key: "Vacancies",
    icon: (
      <svg
        fill="#FFF"
        version="1.1"
        id="Capa_1"
        xmlns="http://www.w3.org/2000/svg"
        width="22px"
        height="22px"
        viewBox="0 0 261.258 261.259"
        xmlSpace="preserve"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          {" "}
          <g>
            {" "}
            <g>
              {" "}
              <path d="M50.591,141.681c-0.348-0.485-0.917-0.761-1.559-0.761h-5.131c-1.057,0-2.075,0.761-2.371,1.778l-5.691,19.723 l-5.64-19.714c-0.292-1.017-1.305-1.787-2.364-1.787H22.5c-0.639,0-1.208,0.28-1.559,0.761c-0.348,0.485-0.425,1.115-0.219,1.718 l10.361,30.644c0.336,0.976,1.363,1.708,2.395,1.708h4.492c1.034,0,2.065-0.732,2.394-1.708l10.447-30.64 C51.016,142.801,50.941,142.171,50.591,141.681z"></path>{" "}
              <path d="M69.101,142.614c-0.348-0.98-1.358-1.689-2.399-1.689h-5.759c-1.045,0-2.056,0.709-2.403,1.689l-10.94,30.648 c-0.214,0.611-0.142,1.246,0.201,1.727c0.345,0.49,0.912,0.771,1.559,0.771h5.181c1.036,0,2.065-0.742,2.389-1.727l1.72-4.942 l10.15,0.079l1.559,4.854c0.315,0.994,1.342,1.736,2.39,1.736h5.437c0.646,0,1.213-0.28,1.563-0.766 c0.343-0.494,0.416-1.115,0.201-1.722L69.101,142.614z M66.209,161.109h-5.022l2.546-7.715L66.209,161.109z"></path>{" "}
              <path d="M96.599,148.485c2.023,0,3.484,0.551,4.459,1.689c0.438,0.514,0.826,1.26,1.157,2.23c0.343,0.989,1.342,1.713,2.369,1.713 h4.87c0.618,0,1.195-0.266,1.587-0.714c0.378-0.443,0.546-1.026,0.459-1.605c-0.282-1.886-1.062-3.771-2.327-5.609 c-2.726-3.902-7.04-5.881-12.832-5.881c-4.354,0-7.997,1.47-10.83,4.359c-3.215,3.29-4.852,7.98-4.852,13.936 c0,5.517,1.436,9.95,4.264,13.161c2.868,3.258,6.83,4.9,11.784,4.9c4.025,0,7.391-1.228,9.995-3.645 c2.345-2.18,3.904-4.976,4.63-8.312c0.13-0.598-0.004-1.199-0.378-1.657c-0.376-0.471-0.945-0.732-1.566-0.732h-4.828 c-1.036,0-2.03,0.732-2.361,1.741c-0.348,1.078-0.754,1.908-1.214,2.487c-0.989,1.265-2.422,1.876-4.377,1.876 c-1.907,0-3.44-0.747-4.684-2.286c-1.286-1.578-1.939-4.08-1.939-7.421c0-3.375,0.63-5.983,1.874-7.757 C93.029,149.293,94.578,148.485,96.599,148.485z"></path>{" "}
              <path d="M134.22,142.614c-0.348-0.98-1.358-1.689-2.399-1.689h-5.764c-1.027,0-2.061,0.728-2.399,1.689l-10.944,30.648 c-0.215,0.611-0.142,1.246,0.201,1.727c0.345,0.49,0.913,0.771,1.559,0.771h5.18c1.036,0,2.065-0.742,2.39-1.727l1.72-4.942 l10.151,0.079l1.559,4.854c0.315,0.994,1.341,1.736,2.389,1.736h5.444c0.644,0,1.204-0.28,1.559-0.761 c0.341-0.49,0.42-1.115,0.206-1.727L134.22,142.614z M126.312,161.109l2.546-7.715l2.476,7.715H126.312z"></path>{" "}
              <path d="M173.634,140.92h-4.406c-1.186,0-2.151,0.966-2.151,2.151v17.156l-10.175-17.875c-0.48-0.831-1.507-1.433-2.469-1.433 h-5.189c-1.186,0-2.156,0.966-2.156,2.151v30.537c0,1.186,0.971,2.151,2.156,2.151h4.406c1.185,0,2.146-0.966,2.146-2.151v-17.591 l10.506,18.314c0.48,0.83,1.517,1.428,2.469,1.428h4.872c1.186,0,2.151-0.966,2.151-2.151v-30.537 C175.781,141.886,174.819,140.92,173.634,140.92z"></path>{" "}
              <path d="M194.281,148.485c2.025,0,3.486,0.551,4.462,1.689c0.438,0.514,0.826,1.26,1.157,2.23 c0.346,0.989,1.345,1.713,2.371,1.713h4.868c0.611,0,1.189-0.266,1.582-0.714c0.383-0.438,0.551-1.018,0.467-1.605 c-0.285-1.881-1.064-3.762-2.329-5.609c-2.726-3.902-7.043-5.881-12.83-5.881c-4.359,0-7.999,1.47-10.832,4.359 c-3.216,3.29-4.85,7.98-4.85,13.936c0,5.517,1.434,9.95,4.262,13.161c2.87,3.258,6.828,4.9,11.784,4.9 c4.022,0,7.393-1.228,9.997-3.645c2.343-2.18,3.901-4.976,4.63-8.312c0.13-0.598-0.01-1.199-0.378-1.657 c-0.379-0.471-0.948-0.732-1.568-0.732h-4.831c-1.036,0-2.025,0.732-2.356,1.741c-0.35,1.078-0.756,1.908-1.218,2.487 c-0.99,1.26-2.418,1.876-4.378,1.876c-1.904,0-3.436-0.747-4.682-2.286c-1.283-1.578-1.937-4.08-1.937-7.421 c0-3.375,0.626-5.983,1.872-7.757C190.715,149.293,192.265,148.485,194.281,148.485z"></path>{" "}
              <path d="M230.544,142.483l-4.994,10.939l-5.218-10.958c-0.43-0.9-1.456-1.545-2.45-1.545h-6.081c-0.687,0-1.251,0.299-1.568,0.831 c-0.317,0.527-0.299,1.176,0.028,1.778l10.305,18.611c0.158,0.29,0.312,0.892,0.312,1.214v10.259c0,1.185,0.967,2.151,2.151,2.151 h4.873c1.186,0,2.146-0.967,2.146-2.151v-10.259c0-0.326,0.154-0.934,0.312-1.232l9.95-18.598c0.322-0.603,0.322-1.256,0.01-1.778 s-0.892-0.826-1.568-0.826h-5.773C231.982,140.92,230.959,141.578,230.544,142.483z"></path>{" "}
              <path d="M28.803,100.125h-7.297C9.649,100.125,0,109.774,0,121.631v73.702c0,11.854,9.649,21.507,21.506,21.507h218.247 c11.858,0,21.506-9.652,21.506-21.507v-73.702c0-11.856-9.647-21.506-21.506-21.506h-7.295V44.419h-14.337l0,0v55.706H43.14 V44.419l0,0H28.803V100.125z M246.917,121.631v73.702c0,3.953-3.216,7.169-7.169,7.169H21.506c-3.953,0-7.169-3.216-7.169-7.169 v-73.702c0-3.953,3.216-7.168,7.169-7.168h7.297h203.646h7.299C243.706,114.462,246.917,117.678,246.917,121.631z"></path>{" "}
            </g>{" "}
          </g>{" "}
        </g>
      </svg>
    ),
    path: "/main/vacancies",
    messageId: "Vacancies",
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <VacanciesPage />,
    inSidebar: true,
  },
  {
    key: "Vacancies form",
    path: "/main/vacancies/form",
    messageId: "Vacancies form",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <VacanciesFormPage />,
  },
  {
    key: "Vacancies edit",
    path: "/main/vacancies/edit/:id",
    messageId: "Vacancies edit",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <VacanciesFormPage />,
  },

  {
    key: "services",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7.49957 18.3333L7.2907 15.4093C7.17841 13.8372 8.42349 12.5 9.99957 12.5C11.5756 12.5 12.8207 13.8372 12.7084 15.4093L12.4996 18.3333"
          stroke="white"
          strokeWidth="1.25"
        />
        <path
          d="M1.95962 11.011C1.66544 9.09671 1.51834 8.13953 1.88026 7.29098C2.24218 6.44244 3.04515 5.86186 4.65108 4.70072L5.85095 3.83317C7.8487 2.38873 8.84758 1.6665 10.0001 1.6665C11.1527 1.6665 12.1516 2.38873 14.1493 3.83317L15.3492 4.70072C16.9551 5.86186 17.7581 6.44244 18.12 7.29098C18.4819 8.13953 18.3348 9.0967 18.0406 11.011L17.7898 12.6435C17.3727 15.3573 17.1642 16.7142 16.191 17.5237C15.2177 18.3332 13.7948 18.3332 10.9491 18.3332H9.05111C6.2054 18.3332 4.78255 18.3332 3.80929 17.5237C2.83604 16.7142 2.62752 15.3573 2.21048 12.6435L1.95962 11.011Z"
          stroke="white"
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
      </svg>
    ),
    path: "/main/services",
    messageId: "Services",
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <ServicesPage />,
    inSidebar: true,
  },
  {
    key: "Services form",
    path: "/main/services/form",
    messageId: "Services form",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <ServicesFormPage />,
  },
  {
    key: "Services edit",
    path: "/main/services/edit/:id",
    messageId: "Services edit",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <ServicesFormPage />,
  },
  // {
  //   key: "Settings",
  //   icon: <SettingOutlined />,
  //   path: "/main/settings",
  //   messageId: "Settings",
  //   hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
  //   element: <Settings />,
  // },
  {
    key: "Logs",
    icon: <SettingOutlined />,
    path: "/main/logs",
    messageId: "Logs",
    hasPermission: [
      RoleTypes.superadmin,
      RoleTypes.sales_manager,
      RoleTypes.service_manager,
    ],
    element: <LogsPage />,
    inSidebar: true,
  },
];

export default menuItems;
