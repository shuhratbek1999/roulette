import { UserOutlined } from "@ant-design/icons";
import { FaBuilding, FaDrum } from "react-icons/fa";
import { GrCatalogOption, GrUserAdmin } from "react-icons/gr";
import { IoFastFoodOutline, IoRestaurantOutline } from "react-icons/io5";
import {
  MdApartment,
  MdOutlineMenuBook,
  MdOutlineSchema,
} from "react-icons/md";
import { SiCodeblocks } from "react-icons/si";
import { TbReport } from "react-icons/tb";
import { MdPendingActions } from "react-icons/md";

const menuItems = [
  {
    type: "group",
    name: "Admin",
    children: [
      {
        key: "dashboard",
        icon: <GrUserAdmin />,
        link: "/main/dashboard",
        messageId: "Dashboard",
      },
    ],
  },
];

export default menuItems;
