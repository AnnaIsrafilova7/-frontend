import { createBrowserRouter } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";
import AdminLayout from "@/components/layout/AdminLayout";
import ProtectedRoute from "@/components/ProtectedRoute";
import Home from "@/pages/Home";
import Destinations from "@/pages/Destinations";
import Gallery from "@/pages/Gallery";
import TravelGuide from "@/pages/TravelGuide";
import Contact from "@/pages/Contact";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Favorites from "@/pages/Favorites";
import NotFound from "@/pages/NotFound";
import Dashboard from "@/pages/admin/Dashboard";
import AdminDestinations from "@/pages/admin/AdminDestinations";
import AdminGallery from "@/pages/admin/AdminGallery";
import AdminUsers from "@/pages/admin/AdminUsers";
import AdminMessages from "@/pages/admin/AdminMessages";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/destinations", element: <Destinations /> },
      { path: "/gallery", element: <Gallery /> },
      { path: "/travel-guide", element: <TravelGuide /> },
      { path: "/contact", element: <Contact /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      {
        element: <ProtectedRoute />,
        children: [{ path: "/favorites", element: <Favorites /> }],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "/admin",
    element: <ProtectedRoute adminOnly />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: "destinations", element: <AdminDestinations /> },
          { path: "gallery", element: <AdminGallery /> },
          { path: "users", element: <AdminUsers /> },
          { path: "messages", element: <AdminMessages /> },
        ],
      },
    ],
  },
]);
