import { Route, Routes } from "react-router-dom";
import ClientLayout from "../layouts/ClientLayout";
import Home from "../pages/client/Home";
import NotFound from "../components/NotFound";
import SubCategoryPage from "../components/SubCategoryPage";
import Register from "../pages/client/Register";
import VerifyEmail from "../pages/client/VerifyEmail";
import Login from "../pages/client/Login";
import ForgotPassword from "../pages/client/ForgotPassword";
import ResetPassword from "../pages/client/ResetPassword";
import RequireAuth from "../components/RequireAuth";
import Profile from "./../pages/client/profile";
const ClientRoutes = () => {
  return (
    <Routes>
      <Route element={<ClientLayout />}>
        <Route path="/" element={<Home />} />
       <Route element={<RequireAuth/>}>
          <Route path="/profile" element={<Profile/>} />
        </Route>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login/>} />
        <Route path="/forgot-password" element={<ForgotPassword/>} />
        <Route path="/reset-password/:token" element={<ResetPassword/>} />
        <Route path="/verify-email/:token" element={<VerifyEmail />} />
        <Route path="/category/:categoryName" element={<SubCategoryPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default ClientRoutes;
