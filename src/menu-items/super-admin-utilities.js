
import {
  IconLayoutGrid,
  IconListCheck,
  IconSchool,
} from "@tabler/icons-react";

// constant
const icons = {
  IconLayoutGrid,
  IconListCheck,
  IconSchool,
};

// ==============================|| SUPER UTILITIES MENU ITEMS ||============================== //

const superUtilities = {
  id: "super-utilities",
  title: "Admins",
  type: "group",
  children: [
    {
      id: "admins",
      title: "Admins",
      icon: icons.IconLayoutGrid,
      type: "collapse",
      children: [
        {
          id: "admin-list",
          title: "Admins List",
          type: "item",
          url: "/admins-list",
          breadcrumbs: true,
        },
        {
          id: "add-admin",
          title: "Add Admin",
          type: "item",
          url: "/add-admin",
          breadcrumbs: true,
        },
      ],
    },
  ],
};

export default superUtilities;
