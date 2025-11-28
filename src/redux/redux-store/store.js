import { configureStore } from "@reduxjs/toolkit";
import adminReducer from "../redux-slice/admins.slice";
import customizationReducer from "store/customizationReducer";
import userReducer from "../redux-slice/user.slice";
import categoryListReducer from "../redux-slice/category.slice";
import unitListReducer from "../redux-slice/unit.slice";
import lectureListReducer from "../redux-slice/lecture.slice";
import courseReducer from "../redux-slice/course.slice";
import usersListReducer from "../redux-slice/users.slice";

// import bannerListReducer from "../redux-slice/banner.slice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    admins: adminReducer,
    course: courseReducer,
    customization: customizationReducer,
    unit: unitListReducer,
    lecture: lectureListReducer,
    category: categoryListReducer,
    users: usersListReducer,
  },
});
