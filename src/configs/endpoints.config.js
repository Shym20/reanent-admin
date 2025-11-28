export const HttpMethod = {
  Get: "GET",
  Post: "POST",
  Put: "PUT",
  Patch: "PATCH",
  Delete: "DELETE",
};

const ApiRoutes = {
  Dashboard: {
    DashboardData: {
      Endpoint: "user/admin/dashboard",
      Method: HttpMethod.Get,
    },
    SuperData: {
      Endpoint: "dashboard/get-superadmin-dashboard",
      Method: HttpMethod.Post,
    },
  },
  Auth: {
    Login: {
      Endpoint: "user/admin/login",
      Method: HttpMethod.Post,
    },
    SignUp: {
      Endpoint: "auth/sign-Up",
      Method: HttpMethod.Post,
    },
    SendOtp: {
      Endpoint: "auth/send-otp",
      Method: HttpMethod.Post,
    },
    VerifyOtp: {
      Endpoint: "auth/verify-otp",
      Method: HttpMethod.Post,
    },
    ResendOtp: {
      Endpoint: "auth/resend-otp",
      Method: HttpMethod.Post,
    },
  },
  Upload: {
    UploadMedia: {
      Endpoint: "upload",
      Method: HttpMethod.Post,
    },
  },
  Category: {
    AllCategories: {
      Endpoint: "category/get-all-categories",
      Method: HttpMethod.Get,
    },
    CategoryById: {
      Endpoint: (categoryId) => `category/get-category-by-id/${categoryId}`,
      Method: HttpMethod.Get,
    },
    AddCategory: {
      Endpoint: "category/create-category",
      Method: HttpMethod.Post,
    },
    EditCategory: {
      Endpoint: (categoryId) => `category/update-category/${categoryId}`,
      Method: HttpMethod.Patch,
    },
    DeleteCategory: {
      Endpoint: (categoryId) => `category/delete-category/${categoryId}`,
      Method: HttpMethod.Delete,
    },
  },
  Properties: {
    AllProperties: {
      Endpoint: "user/admin/properties",
      Method: HttpMethod.Get,
    },
    GetCourseById: {
      Endpoint: (courseId) => `course/get-course/${courseId}`,
      Method: HttpMethod.Get,
    },
    GetPropertyReports: {
      Endpoint: "user/report/get-property-reports",
      Method: HttpMethod.Get,
    },
    UpdatePropertyReportStatus: {
      Endpoint: "user/report/update-status",
      Method: HttpMethod.Put,
    },
    ToggleBlockProperty: {
      Endpoint: (propertyId) => `user/admin/toggle-block/${propertyId}`,
      Method: HttpMethod.Put,
    },

  },
  Unit: {
    AllUnit: {
      Endpoint: "unit/get-all-units",
      Method: HttpMethod.Get,
    },
    UnitById: {
      Endpoint: (unitId) => `unit/get-unit/${unitId}`,
      Method: HttpMethod.Get,
    },
    AddUnit: {
      Endpoint: "unit/create-unit",
      Method: HttpMethod.Post,
    },
    EditUnit: {
      Endpoint: (unitId) => `unit/update-unit/${unitId}`,
      Method: HttpMethod.Patch,
    },
    DeleteUnit: {
      Endpoint: (unitId) => `unit/delete-unit/${unitId}`,
      Method: HttpMethod.Delete,
    },
  },
  Lecture: {
    AllLecture: {
      Endpoint: "lecture/get-all-lectures",
      Method: HttpMethod.Get,
    },
    LectureById: {
      Endpoint: (lectureId) => `lecture/get-lecture/${lectureId}`,
      Method: HttpMethod.Get,
    },
    AddLecture: {
      Endpoint: "lecture/create-lecture",
      Method: HttpMethod.Post,
    },
    EditLecture: {
      Endpoint: (lectureId) => `lecture/update-lecture/${lectureId}`,
      Method: HttpMethod.Patch,
    },
    DeleteLecture: {
      Endpoint: (lectureId) => `lecture/delete-lecture/${lectureId}`,
      Method: HttpMethod.Delete,
    },
  },
  Quiz: {
    AllQuiz: {
      Endpoint: "quiz/get-all-quiz",
      Method: HttpMethod.Get,
    },
    QuizById: {
      Endpoint: "quiz/get-quiz-by-id",
      Method: HttpMethod.Get,
    },
    AddQuiz: {
      Endpoint: "quiz/create-quiz",
      Method: HttpMethod.Post,
    },
    EditQuiz: {
      Endpoint: "quiz/edit-quiz",
      Method: HttpMethod.Post,
    },
    DeleteQuiz: {
      Endpoint: "quiz/delete-quiz",
      Method: HttpMethod.Delete,
    },
  },
  User: {
    AllUsers: {
      Endpoint: "user/admin/users",
      Method: HttpMethod.Get,
    },
    UserById: {
      Endpoint: "user/get-user-by-id",
      Method: HttpMethod.Post,
    },
    UserLesson: {
      Endpoint: "user/get-user-lesson",
      Method: HttpMethod.Post,
    },
    GetUserReports: {
      Endpoint: "user/report/get-user-reports",
      Method: HttpMethod.Get,
    },
    UpdateUserReportStatus: {
      Endpoint: "user/report/update-user-status",
      Method: HttpMethod.Put,
    },
    ToggleBlockUser: {
      Endpoint: (userId) => `user/admin/toggle-user-block/${userId}`,
      Method: HttpMethod.Put,
    },
     SearchPeopleDetail: {
      Endpoint: "/user/profile/search/details",
      Method: HttpMethod.Get,
    },
    UserStats: {
      Endpoint: (data) =>
        `lesson/lesson-response/${data.lessonId}?userId=${data.userId}`,
      Method: HttpMethod.Get,
    },
    AddStudentCourses: {
      Endpoint: (userId) => `user/${userId}/allot-courses`,
      Method: HttpMethod.Post,
    },
    UpdateStudentCourses: {
      Endpoint: (userId) => `user/${userId}/edit-courses`,
      Method: HttpMethod.Patch,
    },
  },
  Feedback: {
    GetFeedbacksOfStudent: {
      Endpoint: (userId) => `user/feedback/${userId}`,
      Method: HttpMethod.Get,
    },
  },
};

export default ApiRoutes;
