import React from "react";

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
import Settings from "./main/Settings";
import ServicesPage from "./main/ServicesPage";
import ServicesFormPage from "./main/ServicesPage/UserFormPage";

const RoleTypes = {
  superadmin: "superadmin",
  sales_manager: "sales_manager",
  service_manager: "service_manager",
}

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
    hasPermission: [RoleTypes.superadmin, RoleTypes.sales_manager, RoleTypes.service_manager],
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
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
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
    hasPermission: [RoleTypes.superadmin, RoleTypes.sales_manager, RoleTypes.service_manager],
    element: <Booking />,
    inSidebar: true,
  },
  {
    key: "Booking form",
    path: "/main/booking/form",
    messageId: "Booking form",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.sales_manager, RoleTypes.service_manager],
    element: <BookingFormPage />,
  },
  {
    key: "Booking edit",
    path: "/main/booking/edit/:id",
    messageId: "Booking edit",
    inSidebar: false,
    hasPermission: [RoleTypes.superadmin, RoleTypes.sales_manager, RoleTypes.service_manager],
    element: <BookingFormPage />,
  },

  // Leads
  {
    key: "callback",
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
    path: "/main/callback",
    messageId: "Call Back",
    hasPermission: [RoleTypes.superadmin, RoleTypes.sales_manager, RoleTypes.service_manager],
    element: <CallBack />,
    inSidebar: true,
    inSidebar: true,
  },
  {  
    key: "vacanciesLeads",
    icon: (
      <svg
        fill="#FFF"
        version="1.1"
        id="Capa_1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xpath="http://www.w3.org/1999/xpath"
        width="22px"
        height="22px"
        viewBox="0 0 261.258 261.259"
        xml:space="preserve"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          stroke-linecap="round"
          stroke-linejoin="round"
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
    path: "/main/vacancies-leads",
    messageId: "Vacancies Leads",
    hasPermission: [RoleTypes.superadmin, RoleTypes.sales_manager, RoleTypes.service_manager],
    element: <VacanciesLeads />,
    inSidebar: true,
  },
  {
    key: "roomLeads",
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
    path: "/main/rooms-leads",
    messageId: "Rooms Leads",
    hasPermission: [RoleTypes.superadmin, RoleTypes.sales_manager, RoleTypes.service_manager],
    element: <RoomsLeads />,
    inSidebar: true,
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
    key: "Room types",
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
    path: "/main/room-types",
    messageId: "Room types",
    hasPermission: [RoleTypes.superadmin, RoleTypes.service_manager],
    element: <RoomTypePage />,
    inSidebar: true,
  },

  {
    key: "Clients",
    icon: (
      <svg
        fill="#FFF"
        width="20px"
        height="20px"
        viewBox="0 0 50 50"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXpath="http://www.w3.org/1999/xpath"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          strokeLinecap="round"
          strokeLinejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <path d="M8 2L8 6L4 6L4 48L46 48L46 14L30 14L30 6L26 6L26 2 Z M 10 4L24 4L24 8L28 8L28 46L19 46L19 39L15 39L15 46L6 46L6 8L10 8 Z M 10 10L10 12L12 12L12 10 Z M 14 10L14 12L16 12L16 10 Z M 18 10L18 12L20 12L20 10 Z M 22 10L22 12L24 12L24 10 Z M 10 15L10 19L12 19L12 15 Z M 14 15L14 19L16 19L16 15 Z M 18 15L18 19L20 19L20 15 Z M 22 15L22 19L24 19L24 15 Z M 30 16L44 16L44 46L30 46 Z M 32 18L32 20L34 20L34 18 Z M 36 18L36 20L38 20L38 18 Z M 40 18L40 20L42 20L42 18 Z M 10 21L10 25L12 25L12 21 Z M 14 21L14 25L16 25L16 21 Z M 18 21L18 25L20 25L20 21 Z M 22 21L22 25L24 25L24 21 Z M 32 22L32 24L34 24L34 22 Z M 36 22L36 24L38 24L38 22 Z M 40 22L40 24L42 24L42 22 Z M 32 26L32 28L34 28L34 26 Z M 36 26L36 28L38 28L38 26 Z M 40 26L40 28L42 28L42 26 Z M 10 27L10 31L12 31L12 27 Z M 14 27L14 31L16 31L16 27 Z M 18 27L18 31L20 31L20 27 Z M 22 27L22 31L24 31L24 27 Z M 32 30L32 32L34 32L34 30 Z M 36 30L36 32L38 32L38 30 Z M 40 30L40 32L42 32L42 30 Z M 10 33L10 37L12 37L12 33 Z M 14 33L14 37L16 37L16 33 Z M 18 33L18 37L20 37L20 33 Z M 22 33L22 37L24 37L24 33 Z M 32 34L32 36L34 36L34 34 Z M 36 34L36 36L38 36L38 34 Z M 40 34L40 36L42 36L42 34 Z M 32 38L32 40L34 40L34 38 Z M 36 38L36 40L38 40L38 38 Z M 40 38L40 40L42 40L42 38 Z M 10 39L10 44L12 44L12 39 Z M 22 39L22 44L24 44L24 39 Z M 32 42L32 44L34 44L34 42 Z M 36 42L36 44L38 44L38 42 Z M 40 42L40 44L42 44L42 42Z"></path>
        </g>
      </svg>
    ),
    path: "/main/clients",
    messageId: "Clients",
    hasPermission: [RoleTypes.superadmin, RoleTypes.sales_manager, RoleTypes.service_manager],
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
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zM8 11c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zM8 13c-2.33 0-7 1.17-7 3.5V20h14v-3.5C15 14.17 10.33 13 8 13zM16 13c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V20h6v-3.5c0-2.33-4.67-3.5-7-3.5z" />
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
        xmlns:xpath="http://www.w3.org/1999/xpath"
        width="22px"
        height="22px"
        viewBox="0 0 261.258 261.259"
        xml:space="preserve"
        stroke="#FFF"
      >
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          stroke-linecap="round"
          stroke-linejoin="round"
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
    element: <VacanciesFormPage />,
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
    hasPermission: [RoleTypes.superadmin, RoleTypes.sales_manager, RoleTypes.service_manager],
    element: <LogsPage />,
    inSidebar: true,
  },
];

export default menuItems;
