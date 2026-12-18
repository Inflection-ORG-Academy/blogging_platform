import { createBrowserRouter, Navigate } from "react-router";
import BlogDetailsPage from "../pages/BlogDetailsPage";
import BlogsPage from "../pages/BlogsPage";
import LoginPage from "../pages/Auth/LoginPage";
import RegisterPage from "../pages/Auth/RegisterPage";
import AdminDashboardPage from "../pages/Admin/DashboardPage";
import HomePage from "../pages/HomePage";
import AdminBlogsPage from "../pages/Admin/AdminBlogsPage";
import AdminBlogDetailsPage from "../pages/Admin/AdminBlogDetailsPage";
import ProtectedRoute from "../components/ProtectedRoute";
import PublicLayout from "../layout/PublicLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "blogs",
        element: <BlogsPage />,
      },
      {
        path: "blogs/:slug",
        element: <BlogDetailsPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    path: "/admin",
    element: <ProtectedRoute allowedRoles={["admin", "author"]} />,
    children: [
      {
        // element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboardPage /> },
          { path: "blogs", element: <AdminBlogsPage /> },
          { path: "blogs/:slug", element: <AdminBlogDetailsPage /> },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
