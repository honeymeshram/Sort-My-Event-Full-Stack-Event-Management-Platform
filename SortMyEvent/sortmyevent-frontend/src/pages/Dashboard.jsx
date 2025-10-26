// // import { useAuth } from "../context/AuthContext";
// // export default function Dashboard() {
// //   const { user } = useAuth();
// //   return (
// //     <div className="container-px py-10">
// //       <h1 className="text-2xl font-semibold">Dashboard</h1>
// //       <p className="mt-2 text-gray-600">Welcome, {user?.fullName} — Role: {user?.role}</p>
// //       <div className="mt-6 rounded-xl bg-white border shadow p-6">
// //         We’ll add role-specific features (Admin approvals, Customer bookings, Vendor services) next.
// //       </div>
// //     </div>
// //   );
// // }

// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function Dashboard() {
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!user) return;
//     if (user.role === "ADMIN") navigate("/admin", { replace: true });
//     else if (user.role === "VENDOR") navigate("/vendor", { replace: true });
//     else navigate("/customer", { replace: true });
//   }, [user, navigate]);

//   return null; // brief flicker at most, we immediately redirect above
// }

// src/pages/Dashboard.jsx
import { useAuth } from "../context/AuthContext";
import AdminDashboard from "./admin/AdminDashboard";
import CustomerDashboard from "./customer/CustomerDashboard";
import VendorDashboard from "./vendor/VendorDashboard";

export default function Dashboard() {
  const { user } = useAuth();

  if (!user) return null;

  switch (user.role) {
    case "ADMIN":
      return <AdminDashboard />;
    case "CUSTOMER":
      return <CustomerDashboard />;
    case "VENDOR":
      return <VendorDashboard />;
    default:
      return <div className="p-6">Unauthorized</div>;
  }
}
