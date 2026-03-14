import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import SideBar from "./components/SideBar";
import { ToastContainer } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import Dashboard from "./components/Dashboard";
import Orders from "./components/Orders";
import Users from "./components/Users";
import Profile from "./components/Profile";
import Products from "./components/Products";
import LoginPage from "./pages/Login";
import ForgotPasswordComp from "./pages/ForgotPassword";
import ResetPasswordComp from "./pages/ResetPassword";
import { useEffect } from "react";
import { GetUser } from "./store/slices/authSlice";
import { fetchAllUsers, fetchDashboardStates } from "./store/slices/adminSlice";
import { FetchAllproduct } from "./store/slices/productsSlice";

function App() {
  const dispatch = useDispatch();
  const { isNavbarOpened } = useSelector((state) => state.extra);
  const { openedComponent } = useSelector((state) => state.extra);
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);
  useEffect(() => {
    dispatch(GetUser());
  }, []);
  useEffect(() => {
    if(isAuthenticated){

      dispatch(fetchDashboardStates());
      dispatch(FetchAllproduct());
    }
  }, [isAuthenticated]);
  const renderDashboardContent = () => {
    switch (openedComponent) {
      case "Dashboard":
        return <Dashboard />;
      case "Orders":
        return <Orders />;
      case "Users":
        return <Users />;
      case "Profile":
        return <Profile />;
      case "Products":
        return <Products />;
      default:
        return <Dashboard />;
    }
  };
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/password/forgot" element={<ForgotPasswordComp />} />
        <Route path="/password/reset/:token" element={<ResetPasswordComp />} />

        {/* Protected Admin Route */}
        <Route
          path="/"
          element={
            isAuthenticated && user?.role === "Admin" ? (
              <div className="flex min-h-screen">
                <SideBar />
                <main
                  className="flex-1 overflow-auto transition-all duration-300"
                  style={{ marginLeft: isNavbarOpened ? 256 : 64 }}
                >
                  {renderDashboardContent()}
                </main>
              </div>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
      <ToastContainer theme="dark" />
    </Router>
  );
}

export default App;
