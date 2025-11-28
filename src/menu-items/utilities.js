import {
  IconBook2,
  IconBooks,
  IconLayoutKanban,
  IconTable,
  IconNotebook,
  IconWriting,
  IconChecklist,
  IconClipboardList,
  IconUsers,
  IconUserScreen,
} from "@tabler/icons-react";

// constant
const icons = {
  IconBook2,
  IconBooks,
  IconLayoutKanban,
  IconTable,
  IconNotebook,
  IconWriting,
  IconChecklist,
  IconClipboardList,
  IconUsers,
  IconUserScreen,
};


const utilities = {
  id: "utilities",

  title: "Utilities",

  type: "group",

  children: [
    {
      id: "users",
      title: "Users",
      icon: icons.IconBooks, // Courses = multiple books
      type: "collapse",
      children: [
        {
          id: "user-list",
          title: "User List",
          type: "item",
          url: "/user-list",
          breadcrumbs: true,
        },
        {
          id: "user-time",
          title: "User Time Spend",
          type: "item",
          url: "/user-time",
          breadcrumbs: true,
        },
        
      ],
    },
    {
      id: "properties",
      title: "Properties",
      icon: icons.IconLayoutKanban, // Sections = split layout
      type: "collapse",
      children: [
        {
          id: "properties-list",
          title: "Properties List",
          type: "item",
          url: "/property-list",
          breadcrumbs: true,
        },
        // {
        //   id: "add-unit",
        //   title: "Add Unit",
        //   type: "item",
        //   url: "/add-unit",
        //   breadcrumbs: true,
        // },
      ],
    },
    {
      id: "Reports",
      title: "Reports",
      icon: icons.IconNotebook, 
      type: "collapse",
      children: [
        {
          id: "report-list",
          title: "Report List",
          type: "item",
          url: "/report-list",
          breadcrumbs: true,
        },
      ],
    },
    // {
    //   id: "category",
    //   title: "Categories",
    //   icon: icons.IconChecklist, // Activities = checklist
    //   type: "collapse",
    //   children: [
    //     {
    //       id: "category-list",
    //       title: "Category List",
    //       type: "item",
    //       url: "/category-list",
    //       breadcrumbs: true,
    //     },
    //     {
    //       id: "add-category",
    //       title: "Add Category",
    //       type: "item",
    //       url: "/add-category",
    //       breadcrumbs: true,
    //     },
    //   ],
    // },
    // {
    //   id: "quiz",
    //   title: "Quiz",
    //   icon: icons.IconChecklist,
    //   type: "collapse",
    //   children: [
    //     {
    //       id: "quiz-list",
    //       title: "Quiz List",
    //       type: "item",
    //       url: "/quiz-list",
    //       breadcrumbs: true,
    //     },
    //     {
    //       id: "add-quiz",
    //       title: "Add Quiz",
    //       type: "item",
    //       url: "/add-quiz",
    //       breadcrumbs: true,
    //     },
    //   ],
    // },
    // Sub-Category
    // {
    //   id: "sub-category",
    //   title: "Sub-Categories",
    //   icon: icons.IconChecklist, // Activities = checklist
    //   type: "collapse",
    //   children: [
    //     {
    //       id: "sub-category-list",
    //       title: "Sub-Category List",
    //       type: "item",
    //       url: "/sub-category-list",
    //       breadcrumbs: true,
    //     },
    //     {
    //       id: "add-sub-category",
    //       title: "Add Sub-Category",
    //       type: "item",
    //       url: "/add-sub-category",
    //       breadcrumbs: true,
    //     },
    //   ],
    // },
    // {
    //   id: "students",
    //   title: "Students",
    //   icon: icons.IconUsers, // Students = group of users
    //   type: "collapse",
    //   children: [
    //     {
    //       id: "student-list",
    //       title: "Student List",
    //       type: "item",
    //       url: "/student-list",
    //       breadcrumbs: true,
    //     },
    //   ],
    // },
  ],
};

export default utilities;
