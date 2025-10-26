// // // src/pages/customer/CustomerDashboard.jsx
// // import { useState, useEffect } from "react";
// // import { format } from "date-fns";
// // import { toast } from "react-toastify";
// // import api from "../../api/axiosClient";

// // export default function CustomerDashboard() {
// //   const [activeTab, setActiveTab] = useState("book");
// //   const [bookings, setBookings] = useState([]);
// //   const [pendingPayments, setPendingPayments] = useState([]);
// //   const [profile, setProfile] = useState({});
// //   const [formData, setFormData] = useState({
// //     eventType: "",
// //     date: "",
// //     budget: "",
// //     services: [],
// //     location: ""
// //   });

// //   // Fetch bookings
// //   useEffect(() => {
// //     fetchBookings();
// //     fetchPendingPayments();
// //     fetchProfile();
// //   }, []);

// //   const fetchBookings = async () => {
// //     try {
// //       const { data } = await api.get("/customer/my-bookings");
// //       setBookings(data);
// //     } catch {
// //       toast.error("Failed to load bookings");
// //     }
// //   };

// //   const fetchPendingPayments = async () => {
// //     try {
// //       const { data } = await api.get("/customer/payments/pending");
// //       setPendingPayments(data);
// //     } catch {
// //       toast.error("Failed to load pending payments");
// //     }
// //   };

// //   const fetchProfile = async () => {
// //     try {
// //       const { data } = await api.get("/customer/profile");
// //       setProfile(data);
// //     } catch {
// //       toast.error("Failed to load profile");
// //     }
// //   };

// //   const handleBookEvent = async (e) => {
// //     e.preventDefault();
// //     if (!formData.eventType || !formData.date || !formData.budget) {
// //       toast.error("Please fill all required fields");
// //       return;
// //     }
// //     try {
// //       await api.post("/customer/book-event", formData);
// //       toast.success("Event booked successfully");
// //       fetchBookings();
// //       setActiveTab("bookings");
// //     } catch {
// //       toast.error("Failed to book event");
// //     }
// //   };

// //   const handlePay = async (eventId) => {
// //     toast.info("Processing payment...");
// //     try {
// //       await api.post(`/customer/pay/${eventId}`);
// //       toast.success("Payment successful");
// //       fetchPendingPayments();
// //       fetchBookings();
// //     } catch {
// //       toast.error("Payment failed");
// //     }
// //   };

// //   const handleDownloadInvoice = (eventId) => {
// //     window.open(`/customer/invoice/${eventId}`, "_blank");
// //   };

// //   const handleProfileSave = async () => {
// //     try {
// //       await api.put("/customer/profile", profile);
// //       toast.success("Profile updated");
// //     } catch {
// //       toast.error("Failed to update profile");
// //     }
// //   };

// //   return (
// //     <div className="p-6">
// //       {/* Tabs */}
// //       <div className="flex space-x-4 border-b mb-4">
// //         {[
// //           { id: "book", label: "Book Event" },
// //           { id: "bookings", label: "My Bookings" },
// //           { id: "payments", label: "Payments" },
// //           { id: "profile", label: "Profile" }
// //         ].map((tab) => (
// //           <button
// //             key={tab.id}
// //             className={`pb-2 ${
// //               activeTab === tab.id
// //                 ? "border-b-2 border-blue-500 text-blue-600"
// //                 : "text-gray-600"
// //             }`}
// //             onClick={() => setActiveTab(tab.id)}
// //           >
// //             {tab.label}
// //           </button>
// //         ))}
// //       </div>

// //       {/* Book Event */}
// //       {activeTab === "book" && (
// //         <form className="space-y-4 max-w-lg" onSubmit={handleBookEvent}>
// //           <input
// //             type="text"
// //             placeholder="Event Type"
// //             className="border p-2 w-full"
// //             value={formData.eventType}
// //             onChange={(e) =>
// //               setFormData({ ...formData, eventType: e.target.value })
// //             }
// //             required
// //           />
// //           <input
// //             type="date"
// //             className="border p-2 w-full"
// //             value={formData.date}
// //             onChange={(e) => setFormData({ ...formData, date: e.target.value })}
// //             required
// //           />
// //           <input
// //             type="number"
// //             placeholder="Budget"
// //             className="border p-2 w-full"
// //             value={formData.budget}
// //             onChange={(e) =>
// //               setFormData({ ...formData, budget: e.target.value })
// //             }
// //             required
// //           />
// //           <input
// //             type="text"
// //             placeholder="Services (comma separated)"
// //             className="border p-2 w-full"
// //             onChange={(e) =>
// //               setFormData({
// //                 ...formData,
// //                 services: e.target.value.split(",").map((s) => s.trim())
// //               })
// //             }
// //           />
// //           <input
// //             type="text"
// //             placeholder="Location"
// //             className="border p-2 w-full"
// //             value={formData.location}
// //             onChange={(e) =>
// //               setFormData({ ...formData, location: e.target.value })
// //             }
// //           />
// //           <button
// //             type="submit"
// //             className="bg-blue-500 text-white px-4 py-2 rounded"
// //           >
// //             Book Event
// //           </button>
// //         </form>
// //       )}

// //       {/* My Bookings */}
// //       {activeTab === "bookings" && (
// //         <table className="w-full border">
// //           <thead className="bg-gray-100">
// //             <tr>
// //               <th className="p-2 border">Event</th>
// //               <th className="p-2 border">Date</th>
// //               <th className="p-2 border">Status</th>
// //               <th className="p-2 border">Invoice</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {bookings.map((b) => (
// //               <tr key={b.id}>
// //                 <td className="p-2 border">{b.eventType}</td>
// //                 <td className="p-2 border">
// //                   {format(new Date(b.date), "yyyy-MM-dd")}
// //                 </td>
// //                 <td className="p-2 border">{b.status}</td>
// //                 <td className="p-2 border">
// //                   {b.status === "COMPLETED" && (
// //                     <button
// //                       onClick={() => handleDownloadInvoice(b.id)}
// //                       className="text-blue-600 underline"
// //                     >
// //                       Download
// //                     </button>
// //                   )}
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       )}

// //       {/* Payments */}
// //       {activeTab === "payments" && (
// //         <div>
// //           {pendingPayments.length === 0 ? (
// //             <p>No pending payments</p>
// //           ) : (
// //             <table className="w-full border">
// //               <thead className="bg-gray-100">
// //                 <tr>
// //                   <th className="p-2 border">Event</th>
// //                   <th className="p-2 border">Amount</th>
// //                   <th className="p-2 border">Action</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {pendingPayments.map((p) => (
// //                   <tr key={p.id}>
// //                     <td className="p-2 border">{p.eventType}</td>
// //                     <td className="p-2 border">{p.amount}</td>
// //                     <td className="p-2 border">
// //                       <button
// //                         onClick={() => handlePay(p.id)}
// //                         className="bg-green-500 text-white px-2 py-1 rounded"
// //                       >
// //                         Pay Now
// //                       </button>
// //                     </td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           )}
// //         </div>
// //       )}

// //       {/* Profile */}
// //       {activeTab === "profile" && (
// //         <div className="space-y-4 max-w-lg">
// //           <input
// //             type="text"
// //             className="border p-2 w-full"
// //             value={profile.fullName || ""}
// //             onChange={(e) =>
// //               setProfile({ ...profile, fullName: e.target.value })
// //             }
// //           />
// //           <input
// //             type="email"
// //             className="border p-2 w-full"
// //             value={profile.email || ""}
// //             onChange={(e) =>
// //               setProfile({ ...profile, email: e.target.value })
// //             }
// //           />
// //           <input
// //             type="text"
// //             className="border p-2 w-full"
// //             value={profile.phone || ""}
// //             onChange={(e) =>
// //               setProfile({ ...profile, phone: e.target.value })
// //             }
// //           />
// //           <button
// //             onClick={handleProfileSave}
// //             className="bg-blue-500 text-white px-4 py-2 rounded"
// //           >
// //             Save
// //           </button>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }


// // src/pages/customer/CustomerDashboard.jsx
// import { useState, useEffect } from "react";
// import { format } from "date-fns";
// import { toast } from "react-toastify";
// import api from "../../api/axiosClient";

// export default function CustomerDashboard() {
//   const [activeTab, setActiveTab] = useState("book");
//   const [bookings, setBookings] = useState([]);
//   const [pendingPayments, setPendingPayments] = useState([]);
//   const [profile, setProfile] = useState({});
//   const [eventTypes, setEventTypes] = useState([]); // for dropdown
//   const [formData, setFormData] = useState({
//     eventTypeId: "",
//     eventDate: "",
//     budget: "",
//     servicesNeeded: [],
//     location: ""
//   });

//   useEffect(() => {
//     fetchEventTypes();
//     fetchBookings();
//     fetchPendingPayments();
//     fetchProfile();
//   }, []);

//   const fetchEventTypes = async () => {
//     try {
//       const { data } = await api.get("/event-types"); // make sure backend exposes this
//       setEventTypes(data);
//     } catch {
//       toast.error("Failed to load event types");
//     }
//   };

// const fetchBookings = async () => {
//   try {
//     const { data } = await api.get("/customer/my-bookings");
//     // Adjust below depending on actual backend response
//     if (Array.isArray(data)) {
//       setBookings(data);
//     } else if (Array.isArray(data.bookings)) {
//       setBookings(data.bookings);
//     } else {
//       setBookings([]);
//     }
//   } catch {
//     toast.error("Failed to load bookings");
//     setBookings([]);
//   }
// };



//   const fetchPendingPayments = async () => {
//     try {
//       const { data } = await api.get("/customer/payments/pending");
//       setPendingPayments(data);
//     } catch {
//       toast.error("Failed to load pending payments");
//     }
//   };

//   const fetchProfile = async () => {
//     try {
//       const { data } = await api.get("/customer/profile");
//       setProfile(data);
//     } catch {
//       toast.error("Failed to load profile");
//     }
//   };

//   const handleBookEvent = async (e) => {
//     e.preventDefault();
//     if (!formData.eventTypeId || !formData.eventDate || !formData.budget) {
//       toast.error("Please fill all required fields");
//       return;
//     }
//     try {
//       // Prepare payload with correct field names
//       const payload = {
//         eventTypeId: Number(formData.eventTypeId),
//         eventDate: formData.eventDate,
//         budget: formData.budget,
//         servicesNeeded: formData.servicesNeeded,
//         location: formData.location
//       };
//       await api.post("/customer/book-event", payload);
//       toast.success("Event booked successfully");
//       fetchBookings();
//       setActiveTab("bookings");
//       // Reset form if desired
//       setFormData({
//         eventTypeId: "",
//         eventDate: "",
//         budget: "",
//         servicesNeeded: [],
//         location: ""
//       });
//     } catch {
//       toast.error("Failed to book event");
//     }
//   };

//   const handlePay = async (eventId) => {
//     toast.info("Processing payment...");
//     try {
//       await api.post(`/customer/pay/${eventId}`);
//       toast.success("Payment successful");
//       fetchPendingPayments();
//       fetchBookings();
//     } catch {
//       toast.error("Payment failed");
//     }
//   };

//   const handleDownloadInvoice = (eventId) => {
//     window.open(`/customer/invoice/${eventId}`, "_blank");
//   };

//   const handleProfileSave = async () => {
//     try {
//       await api.put("/customer/profile", profile);
//       toast.success("Profile updated");
//     } catch {
//       toast.error("Failed to update profile");
//     }
//   };

//   return (
//     <div className="p-6">
//       {/* Tabs */}
//       <div className="flex space-x-4 border-b mb-4">
//         {[
//           { id: "book", label: "Book Event" },
//           { id: "bookings", label: "My Bookings" },
//           { id: "payments", label: "Payments" },
//           { id: "profile", label: "Profile" }
//         ].map((tab) => (
//           <button
//             key={tab.id}
//             className={`pb-2 ${
//               activeTab === tab.id
//                 ? "border-b-2 border-blue-500 text-blue-600"
//                 : "text-gray-600"
//             }`}
//             onClick={() => setActiveTab(tab.id)}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* Book Event */}
//       {activeTab === "book" && (
//         <form className="space-y-4 max-w-lg" onSubmit={handleBookEvent}>
//           <select
//             className="border p-2 w-full"
//             value={formData.eventTypeId}
//             onChange={(e) =>
//               setFormData({ ...formData, eventTypeId: e.target.value })
//             }
//             required
//           >
//             <option value="" disabled>
//               Select Event Type
//             </option>
//             {eventTypes.map((et) => (
//               <option key={et.id} value={et.id}>
//                 {et.name}
//               </option>
//             ))}
//           </select>

//           <input
//             type="date"
//             className="border p-2 w-full"
//             value={formData.eventDate}
//             onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
//             required
//           />
//           <input
//             type="number"
//             placeholder="Budget"
//             className="border p-2 w-full"
//             value={formData.budget}
//             onChange={(e) =>
//               setFormData({ ...formData, budget: e.target.value })
//             }
//             required
//             min="0"
//             step="0.01"
//           />
//           <input
//             type="text"
//             placeholder="Services (comma separated)"
//             className="border p-2 w-full"
//             value={formData.servicesNeeded.join(", ")}
//             onChange={(e) =>
//               setFormData({
//                 ...formData,
//                 servicesNeeded: e.target.value.split(",").map((s) => s.trim())
//               })
//             }
//           />
//           <input
//             type="text"
//             placeholder="Location"
//             className="border p-2 w-full"
//             value={formData.location}
//             onChange={(e) =>
//               setFormData({ ...formData, location: e.target.value })
//             }
//           />
//           <button
//             type="submit"
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//           >
//             Book Event
//           </button>
//         </form>
//       )}

//       {/* My Bookings */}
//       {activeTab === "bookings" && (
//         <table className="w-full border">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-2 border">Event</th>
//               <th className="p-2 border">Date</th>
//               <th className="p-2 border">Status</th>
//               <th className="p-2 border">Invoice</th>
//             </tr>
//           </thead>
//           <tbody>
//             {bookings.map((b) => (
//               <tr key={b.id}>
//                 <td className="p-2 border">{b.eventType?.name || ""}</td>
//                 <td className="p-2 border">
//                   {format(new Date(b.eventDate), "yyyy-MM-dd")}
//                 </td>
//                 <td className="p-2 border">{b.status}</td>
//                 <td className="p-2 border">
//                   {b.status === "COMPLETED" && (
//                     <button
//                       onClick={() => handleDownloadInvoice(b.id)}
//                       className="text-blue-600 underline"
//                     >
//                       Download
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}

//       {/* Payments */}
//       {activeTab === "payments" && (
//         <div>
//           {pendingPayments.length === 0 ? (
//             <p>No pending payments</p>
//           ) : (
//             <table className="w-full border">
//               <thead className="bg-gray-100">
//                 <tr>
//                   <th className="p-2 border">Event</th>
//                   <th className="p-2 border">Amount</th>
//                   <th className="p-2 border">Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {pendingPayments.map((p) => (
//                   <tr key={p.id}>
//                     <td className="p-2 border">{p.eventType?.name || ""}</td>
//                     <td className="p-2 border">{p.amount}</td>
//                     <td className="p-2 border">
//                       <button
//                         onClick={() => handlePay(p.id)}
//                         className="bg-green-500 text-white px-2 py-1 rounded"
//                       >
//                         Pay Now
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       )}

//       {/* Profile */}
//       {activeTab === "profile" && (
//         <div className="space-y-4 max-w-lg">
//           <input
//             type="text"
//             className="border p-2 w-full"
//             value={profile.fullName || ""}
//             onChange={(e) =>
//               setProfile({ ...profile, fullName: e.target.value })
//             }
//           />
//           <input
//             type="email"
//             className="border p-2 w-full"
//             value={profile.email || ""}
//             onChange={(e) =>
//               setProfile({ ...profile, email: e.target.value })
//             }
//           />
//           <input
//             type="text"
//             className="border p-2 w-full"
//             value={profile.phone || ""}
//             onChange={(e) =>
//               setProfile({ ...profile, phone: e.target.value })
//             }
//           />
//           <button
//             onClick={handleProfileSave}
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//           >
//             Save
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }


// // src/pages/customer/CustomerDashboard.jsx
// import { useState, useEffect } from "react";
// import { format } from "date-fns";
// import { toast } from "react-toastify";
// import api from "../../api/axiosClient";

// export default function CustomerDashboard() {
//   const [activeTab, setActiveTab] = useState("book");
//   const [bookings, setBookings] = useState([]);
//   const [pendingPayments, setPendingPayments] = useState([]);
//   const [profile, setProfile] = useState({});
//   const [eventTypes, setEventTypes] = useState([]);
//   const [formData, setFormData] = useState({
//     eventTypeId: "",
//     eventDate: "",
//     budget: "",
//     servicesNeeded: [],
//     location: ""
//   });

//   useEffect(() => {
//     fetchEventTypes();
//     fetchBookings();
//     fetchPendingPayments();
//     fetchProfile();
//   }, []);

//   const fetchEventTypes = async () => {
//     try {
//       const { data } = await api.get("/event-types");
//       setEventTypes(data);
//     } catch {
//       toast.error("Failed to load event types");
//     }
//   };

//   const fetchBookings = async () => {
//     try {
//       const { data } = await api.get("/customer/my-bookings");
//       setBookings(data);
//     } catch {
//       toast.error("Failed to load bookings");
//     }
//   };

//   const fetchPendingPayments = async () => {
//     try {
//       const { data } = await api.get("/customer/payments/pending");
//       setPendingPayments(data);
//     } catch {
//       toast.error("Failed to load pending payments");
//     }
//   };

//   const fetchProfile = async () => {
//     try {
//       const { data } = await api.get("/customer/profile");
//       setProfile(data);
//     } catch {
//       toast.error("Failed to load profile");
//     }
//   };

//   const handleBookEvent = async (e) => {
//     e.preventDefault();
//     if (!formData.eventTypeId || !formData.eventDate || !formData.budget) {
//       toast.error("Please fill all required fields");
//       return;
//     }
//     try {
//       const payload = {
//         eventTypeId: Number(formData.eventTypeId),
//         eventDate: formData.eventDate,
//         budget: formData.budget,
//         servicesNeeded: formData.servicesNeeded,
//         location: formData.location
//       };
//       await api.post("/customer/book-event", payload);
//       toast.success("Event booked successfully");
//       fetchBookings();
//       setActiveTab("bookings");
//       setFormData({
//         eventTypeId: "",
//         eventDate: "",
//         budget: "",
//         servicesNeeded: [],
//         location: ""
//       });
//     } catch {
//       toast.error("Failed to book event");
//     }
//   };

//   // This must match the backend: usually payment is by invoiceId
//   const handlePay = async (invoiceId) => {
//     toast.info("Processing payment...");
//     try {
//       await api.post(`/customer/invoice/${invoiceId}/pay`);
//       toast.success("Payment successful");
//       fetchPendingPayments();
//       fetchBookings();
//     } catch {
//       toast.error("Payment failed");
//     }
//   };

//   const handleDownloadInvoice = (invoiceId) => {
//     window.open(`/customer/invoice/${invoiceId}/pdf`, "_blank");
//   };

//   const handleProfileSave = async () => {
//     try {
//       await api.put("/customer/profile", profile);
//       toast.success("Profile updated");
//     } catch {
//       toast.error("Failed to update profile");
//     }
//   };

//   return (
//     <div className="p-6">
//       {/* Tabs */}
//       <div className="flex space-x-4 border-b mb-4">
//         {[
//           { id: "book", label: "Book Event" },
//           { id: "bookings", label: "My Bookings" },
//           { id: "payments", label: "Payments" },
//           { id: "profile", label: "Profile" }
//         ].map((tab) => (
//           <button
//             key={tab.id}
//             className={`pb-2 ${
//               activeTab === tab.id
//                 ? "border-b-2 border-blue-500 text-blue-600"
//                 : "text-gray-600"
//             }`}
//             onClick={() => setActiveTab(tab.id)}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* Book Event */}
//       {activeTab === "book" && (
//         <form className="space-y-4 max-w-lg" onSubmit={handleBookEvent}>
//           <select
//             className="border p-2 w-full"
//             value={formData.eventTypeId}
//             onChange={(e) =>
//               setFormData({ ...formData, eventTypeId: e.target.value })
//             }
//             required
//           >
//             <option value="" disabled>
//               Select Event Type
//             </option>
//             {eventTypes.map((et) => (
//               <option key={et.id} value={et.id}>
//                 {et.name}
//               </option>
//             ))}
//           </select>
//           <input
//             type="date"
//             className="border p-2 w-full"
//             value={formData.eventDate}
//             onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
//             required
//           />
//           <input
//             type="number"
//             placeholder="Budget"
//             className="border p-2 w-full"
//             value={formData.budget}
//             onChange={(e) =>
//               setFormData({ ...formData, budget: e.target.value })
//             }
//             required
//             min="0"
//             step="0.01"
//           />
//           <input
//             type="text"
//             placeholder="Services (comma separated)"
//             className="border p-2 w-full"
//             value={formData.servicesNeeded.join(", ")}
//             onChange={(e) =>
//               setFormData({
//                 ...formData,
//                 servicesNeeded: e.target.value.split(",").map((s) => s.trim())
//               })
//             }
//           />
//           <input
//             type="text"
//             placeholder="Location"
//             className="border p-2 w-full"
//             value={formData.location}
//             onChange={(e) =>
//               setFormData({ ...formData, location: e.target.value })
//             }
//           />
//           <button
//             type="submit"
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//           >
//             Book Event
//           </button>
//         </form>
//       )}

//       {/* My Bookings */}
//       {activeTab === "bookings" && (
//         <table className="w-full border">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="p-2 border">Event</th>
//               <th className="p-2 border">Date</th>
//               <th className="p-2 border">Status</th>
//               <th className="p-2 border">Invoice</th>
//             </tr>
//           </thead>
//           <tbody>
//             {bookings.map((b) => (
//               <tr key={b.id}>
//                 <td className="p-2 border">{b.eventType?.name || b.eventType || ""}</td>
//                 <td className="p-2 border">
//                   {b.eventDate ? format(new Date(b.eventDate), "yyyy-MM-dd") : ""}
//                 </td>
//                 <td className="p-2 border">{b.status}</td>
//                 <td className="p-2 border">
//                   {/* If invoice (for booking) is PAID, show download */}
//                   {b.invoice && b.invoice.status === "PAID" && (
//                     <button
//                       onClick={() => handleDownloadInvoice(b.invoice.id)}
//                       className="text-blue-600 underline"
//                     >
//                       Download
//                     </button>
//                   )}
//                   {/* If you want the download only when booking is completed: */}
//                   {b.status === "COMPLETED" && b.invoice && (
//                     <button
//                       onClick={() => handleDownloadInvoice(b.invoice.id)}
//                       className="text-blue-600 underline"
//                     >
//                       Download
//                     </button>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}

//       {/* Payments */}
//       {activeTab === "payments" && (
//         <div>
//           {pendingPayments.length === 0 ? (
//             <p>No pending payments</p>
//           ) : (
//             <table className="w-full border">
//               <thead className="bg-gray-100">
//                 <tr>
//                   <th className="p-2 border">Event</th>
//                   <th className="p-2 border">Amount</th>
//                   <th className="p-2 border">Action</th>
//                   <th className="p-2 border">Invoice</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {pendingPayments.map((p) => (
//                   <tr key={p.id}>
//                     <td className="p-2 border">{p.eventType?.name || p.eventType || ""}</td>
//                     <td className="p-2 border">{p.total || p.amount}</td>
//                     <td className="p-2 border">
//                       {p.status === "UNPAID" && (
//                         <button
//                           onClick={() => handlePay(p.id)}
//                           className="bg-green-500 text-white px-2 py-1 rounded"
//                         >
//                           Pay Now
//                         </button>
//                       )}
//                       {p.status === "PAID" && <span className="text-green-600">Paid</span>}
//                     </td>
//                     <td className="p-2 border">
//                       {p.status === "PAID" && p.pdfUrl && (
//                         <button
//                           onClick={() => handleDownloadInvoice(p.id)}
//                           className="text-blue-600 underline"
//                         >
//                           Download PDF
//                         </button>
//                       )}
//                       {p.status === "UNPAID" && <span className="text-gray-400">-</span>}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       )}

//       {/* Profile */}
//       {activeTab === "profile" && (
//         <div className="space-y-4 max-w-lg">
//           <input
//             type="text"
//             className="border p-2 w-full"
//             value={profile.fullName || ""}
//             onChange={(e) =>
//               setProfile({ ...profile, fullName: e.target.value })
//             }
//           />
//           <input
//             type="email"
//             className="border p-2 w-full"
//             value={profile.email || ""}
//             onChange={(e) =>
//               setProfile({ ...profile, email: e.target.value })
//             }
//           />
//           <input
//             type="text"
//             className="border p-2 w-full"
//             value={profile.phone || ""}
//             onChange={(e) =>
//               setProfile({ ...profile, phone: e.target.value })
//             }
//           />
//           <button
//             onClick={handleProfileSave}
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//           >
//             Save
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }




// import { useState, useEffect } from "react";
// import { format } from "date-fns";
// import { toast } from "react-toastify";
// import api from "../../api/axiosClient";

// export default function CustomerDashboard() {
//   const [activeTab, setActiveTab] = useState("book");
//   const [bookings, setBookings] = useState([]);
//   const [pendingPayments, setPendingPayments] = useState([]);
//   const [profile, setProfile] = useState({});
//   const [eventTypes, setEventTypes] = useState([]); // for dropdown
//   const [formData, setFormData] = useState({
//     eventTypeId: "",
//     eventDate: "",
//     budget: "",
//     servicesNeeded: [],
//     location: ""
//   });


//   useEffect(() => {
//     fetchEventTypes();
//     fetchBookings();
//     fetchPendingPayments();
//     fetchProfile();
//   }, []);

//   const fetchEventTypes = async () => {
//     try {
//       const { data } = await api.get("/event-types");
//       setEventTypes(Array.isArray(data) ? data : []);
//     } catch {
//       toast.error("Failed to load event types");
//       setEventTypes([]);
//     }
//   };

// const fetchBookings = async () => {
//   try {
//     const { data } = await api.get("/customer/my-bookings");
//     console.log("Bookings fetched from API:", data);
//     setBookings(Array.isArray(data) ? data : []);
//   } catch {
//     toast.error("Failed to load bookings");
//     setBookings([]);
//   }
// };


//   const fetchPendingPayments = async () => {
//     try {
//       const { data } = await api.get("/customer/payments/pending");
//       setPendingPayments(Array.isArray(data) ? data : []);
//     } catch {
//       toast.error("Failed to load pending payments");
//       setPendingPayments([]);
//     }
//   };

//   const fetchProfile = async () => {
//     try {
//       const { data } = await api.get("/customer/profile");
//       setProfile(data || {});
//     } catch {
//       toast.error("Failed to load profile");
//       setProfile({});
//     }
//   };

//   const handleBookEvent = async (e) => {
//     e.preventDefault();
//     if (!formData.eventTypeId || !formData.eventDate || !formData.budget) {
//       toast.error("Please fill all required fields");
//       return;
//     }
//     try {
//       const payload = {
//         eventTypeId: Number(formData.eventTypeId),
//         eventDate: formData.eventDate,
//         budget: formData.budget,
//         servicesNeeded: formData.servicesNeeded,
//         location: formData.location
//       };
//       await api.post("/customer/book-event", payload);
//       toast.success("Event booked successfully");
//       fetchBookings();
//       setActiveTab("bookings");
//       setFormData({
//         eventTypeId: "",
//         eventDate: "",
//         budget: "",
//         servicesNeeded: [],
//         location: ""
//       });
//     } catch {
//       toast.error("Failed to book event");
//     }
//   };

//   const handlePay = async (eventId) => {
//     toast.info("Processing payment...");
//     try {
//       await api.post(`/customer/pay/${eventId}`);
//       toast.success("Payment successful");
//       fetchPendingPayments();
//       fetchBookings();
//     } catch {
//       toast.error("Payment failed");
//     }
//   };

//   const handleDownloadInvoice = (eventId) => {
//     window.open(`/customer/invoice/${eventId}`, "_blank");
//   };

//   const handleProfileSave = async () => {
//     try {
//       await api.put("/customer/profile", profile);
//       toast.success("Profile updated");
//     } catch {
//       toast.error("Failed to update profile");
//     }
//   };

//   return (
//     <div className="p-6">
//       {/* Tabs */}
//       <div className="flex space-x-4 border-b mb-4">
//         {[
//           { id: "book", label: "Book Event" },
//           { id: "bookings", label: "My Bookings" },
//           { id: "payments", label: "Payments" },
//           { id: "profile", label: "Profile" }
//         ].map((tab) => (
//           <button
//             key={tab.id}
//             className={`pb-2 ${
//               activeTab === tab.id
//                 ? "border-b-2 border-blue-500 text-blue-600"
//                 : "text-gray-600"
//             }`}
//             onClick={() => setActiveTab(tab.id)}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* Book Event */}
//       {activeTab === "book" && (
//         <form className="space-y-4 max-w-lg" onSubmit={handleBookEvent}>
//           <select
//             className="border p-2 w-full"
//             value={formData.eventTypeId}
//             onChange={(e) =>
//               setFormData({ ...formData, eventTypeId: e.target.value })
//             }
//             required
//           >
//             <option value="" disabled>
//               Select Event Type
//             </option>
//             {eventTypes.map((et) => (
//               <option key={et.id} value={et.id}>
//                 {et.name}
//               </option>
//             ))}
//           </select>
//           <input
//             type="date"
//             className="border p-2 w-full"
//             value={formData.eventDate}
//             onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
//             required
//           />
//           <input
//             type="number"
//             placeholder="Budget"
//             className="border p-2 w-full"
//             value={formData.budget}
//             onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
//             required
//             min="0"
//             step="0.01"
//           />
//           <input
//             type="text"
//             placeholder="Services (comma separated)"
//             className="border p-2 w-full"
//             value={formData.servicesNeeded.join(", ")}
//             onChange={(e) =>
//               setFormData({
//                 ...formData,
//                 servicesNeeded: e.target.value.split(",").map((s) => s.trim())
//               })
//             }
//           />
//           <input
//             type="text"
//             placeholder="Location"
//             className="border p-2 w-full"
//             value={formData.location}
//             onChange={(e) => setFormData({ ...formData, location: e.target.value })}
//           />
//           <button
//             type="submit"
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//           >
//             Book Event
//           </button>
//         </form>
//       )}

//       {/* My Bookings */}
//       {activeTab === "bookings" && (
//         <>
//           {/* DEBUG: See current bookings */}
//           {/* <pre>{JSON.stringify(bookings, null, 2)}</pre> */}
//           {/* <pre>{JSON.stringify(bookings, null, 2)}</pre> */}

//           <table className="w-full border">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="p-2 border">Event</th>
//                 <th className="p-2 border">Date</th>
//                 <th className="p-2 border">Status</th>
//                 <th className="p-2 border">Invoice</th>
//               </tr>
//             </thead>
//             <tbody>
//               {(Array.isArray(bookings) && bookings.length > 0) ? (
//                 bookings.map((b) => (
//                   <tr key={b.id}>
//                     <td className="p-2 border">{b.eventType?.name || ""}</td>
//                     <td className="p-2 border">
//                       {b.eventDate ? format(new Date(b.eventDate), "yyyy-MM-dd") : ""}
//                     </td>
//                     <td className="p-2 border">{b.status}</td>
//                     <td className="p-2 border">
//                       {b.status === "COMPLETED" && (
//                         <button
//                           onClick={() => handleDownloadInvoice(b.id)}
//                           className="text-blue-600 underline"
//                         >
//                           Download
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={4} className="p-2 text-center text-gray-500">
//                     No bookings found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </>
//       )}

//       {/* Payments */}
//       {activeTab === "payments" && (
//         <div>
//           {(Array.isArray(pendingPayments) && pendingPayments.length === 0) ? (
//             <p>No pending payments</p>
//           ) : (
//             <table className="w-full border">
//               <thead className="bg-gray-100">
//                 <tr>
//                   <th className="p-2 border">Event</th>
//                   <th className="p-2 border">Amount</th>
//                   <th className="p-2 border">Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {(Array.isArray(pendingPayments) ? pendingPayments : []).map((p) => (
//                   <tr key={p.id}>
//                     <td className="p-2 border">{p.eventType?.name || ""}</td>
//                     <td className="p-2 border">{p.amount}</td>
//                     <td className="p-2 border">
//                       <button
//                         onClick={() => handlePay(p.id)}
//                         className="bg-green-500 text-white px-2 py-1 rounded"
//                       >
//                         Pay Now
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       )}

//       {/* Profile */}
//       {activeTab === "profile" && (
//         <div className="space-y-4 max-w-lg">
//           <input
//             type="text"
//             className="border p-2 w-full"
//             value={profile.fullName || ""}
//             onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
//           />
//           <input
//             type="email"
//             className="border p-2 w-full"
//             value={profile.email || ""}
//             onChange={(e) => setProfile({ ...profile, email: e.target.value })}
//           />
//           <input
//             type="text"
//             className="border p-2 w-full"
//             value={profile.phone || ""}
//             onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
//           />
//           <button
//             onClick={handleProfileSave}
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//           >
//             Save
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// import { useState, useEffect } from "react";
// import { format } from "date-fns";
// import { toast } from "react-toastify";
// import api from "../../api/axiosClient";

// export default function CustomerDashboard() {
//   // Use tracer for bookings state to detect unwanted resets
//   const [bookings, _setBookings] = useState([]);
//   function setBookings(val) {
//     console.trace("setBookings called with:", val);
//     _setBookings(val);
//   }

//   const [activeTab, setActiveTab] = useState("book");
//   const [pendingPayments, setPendingPayments] = useState([]);
//   const [profile, setProfile] = useState({});
//   const [eventTypes, setEventTypes] = useState([]);
//   const [formData, setFormData] = useState({
//     eventTypeId: "",
//     eventDate: "",
//     budget: "",
//     servicesNeeded: [],
//     location: ""
//   });

//   useEffect(() => {
//     fetchEventTypes();
//     fetchBookings();
//     fetchPendingPayments();
//     fetchProfile();
//   }, []);

//   const fetchEventTypes = async () => {
//     try {
//       const { data } = await api.get("/event-types");
//       setEventTypes(Array.isArray(data) ? data : []);
//     } catch {
//       toast.error("Failed to load event types");
//       setEventTypes([]);
//     }
//   };

//   const fetchBookings = async () => {
//     try {
//       const { data } = await api.get("/customer/my-bookings");
//       console.log("Bookings fetched from API:", data);
//       setBookings(Array.isArray(data) ? data : []);
//     } catch {
//       toast.error("Failed to load bookings");
//     }
//   };

//   const fetchPendingPayments = async () => {
//     try {
//       const { data } = await api.get("/customer/payments/pending");
//       setPendingPayments(Array.isArray(data) ? data : []);
//     } catch {
//       toast.error("Failed to load pending payments");
//       setPendingPayments([]);
//     }
//   };

//   const fetchProfile = async () => {
//     try {
//       const { data } = await api.get("/customer/profile");
//       setProfile(data || {});
//     } catch {
//       toast.error("Failed to load profile");
//       setProfile({});
//     }
//   };

//   const handleBookEvent = async (e) => {
//     e.preventDefault();
//     if (!formData.eventTypeId || !formData.eventDate || !formData.budget) {
//       toast.error("Please fill all required fields");
//       return;
//     }
//     try {
//       const payload = {
//         eventTypeId: Number(formData.eventTypeId),
//         eventDate: formData.eventDate,
//         budget: formData.budget,
//         servicesNeeded: formData.servicesNeeded,
//         location: formData.location
//       };
//       await api.post("/customer/book-event", payload);
//       toast.success("Event booked successfully");
//       fetchBookings();
//       setActiveTab("bookings");
//       setFormData({
//         eventTypeId: "",
//         eventDate: "",
//         budget: "",
//         servicesNeeded: [],
//         location: ""
//       });
//     } catch {
//       toast.error("Failed to book event");
//     }
//   };

//   const handlePay = async (eventId) => {
//     toast.info("Processing payment...");
//     try {
//       await api.post(`/customer/pay/${eventId}`);
//       toast.success("Payment successful");
//       fetchPendingPayments();
//       fetchBookings();
//     } catch {
//       toast.error("Payment failed");
//     }
//   };

//   const handleDownloadInvoice = (eventId) => {
//     window.open(`/customer/invoice/${eventId}`, "_blank");
//   };

//   const handleProfileSave = async () => {
//     try {
//       await api.put("/customer/profile", profile);
//       toast.success("Profile updated");
//     } catch {
//       toast.error("Failed to update profile");
//     }
//   };

//   return (
//     <div className="p-6">
//       {/* Tabs */}
//       <div className="flex space-x-4 border-b mb-4">
//         {[
//           { id: "book", label: "Book Event" },
//           { id: "bookings", label: "My Bookings" },
//           { id: "payments", label: "Payments" },
//           { id: "profile", label: "Profile" }
//         ].map((tab) => (
//           <button
//             key={tab.id}
//             className={`pb-2 ${
//               activeTab === tab.id
//                 ? "border-b-2 border-blue-500 text-blue-600"
//                 : "text-gray-600"
//             }`}
//             onClick={() => setActiveTab(tab.id)}
//           >
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* Book Event */}
//       {activeTab === "book" && (
//         <form className="space-y-4 max-w-lg" onSubmit={handleBookEvent}>
//           <select
//             className="border p-2 w-full"
//             value={formData.eventTypeId}
//             onChange={(e) => setFormData({ ...formData, eventTypeId: e.target.value })}
//             required
//           >
//             <option value="" disabled>
//               Select Event Type
//             </option>
//             {eventTypes.map((et) => (
//               <option key={et.id} value={et.id}>
//                 {et.name}
//               </option>
//             ))}
//           </select>
//           <input
//             type="date"
//             className="border p-2 w-full"
//             value={formData.eventDate}
//             onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
//             required
//           />
//           <input
//             type="number"
//             placeholder="Budget"
//             className="border p-2 w-full"
//             value={formData.budget}
//             onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
//             required
//             min="0"
//             step="0.01"
//           />
//           <input
//             type="text"
//             placeholder="Services (comma separated)"
//             className="border p-2 w-full"
//             value={formData.servicesNeeded.join(", ")}
//             onChange={(e) =>
//               setFormData({
//                 ...formData,
//                 servicesNeeded: e.target.value.split(",").map((s) => s.trim())
//               })
//             }
//           />
//           <input
//             type="text"
//             placeholder="Location"
//             className="border p-2 w-full"
//             value={formData.location}
//             onChange={(e) => setFormData({ ...formData, location: e.target.value })}
//           />
//           <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
//             Book Event
//           </button>
//         </form>
//       )}

//       {/* My Bookings */}
//       {activeTab === "bookings" && (
//         <>
//           {/* <pre>{JSON.stringify(bookings, null, 2)}</pre> */}
//           <table className="w-full border">
//             <thead className="bg-gray-100">
//               <tr>
//                 <th className="p-2 border">Event</th>
//                 <th className="p-2 border">Date</th>
//                 <th className="p-2 border">Status</th>
//                 <th className="p-2 border">Invoice</th>
//               </tr>
//             </thead>
//             <tbody>
//               {(Array.isArray(bookings) && bookings.length > 0) ? (
//                 bookings.map((b) => (
//                   <tr key={b.id}>
//                     <td className="p-2 border">{b.eventTypeName || ""}</td>
//                     <td className="p-2 border">
//                       {b.eventDate ? format(new Date(b.eventDate), "yyyy-MM-dd") : ""}
//                     </td>
//                     <td className="p-2 border">{b.status}</td>
//                     <td className="p-2 border">
//                       {b.status === "COMPLETED" && (
//                         <button
//                           onClick={() => handleDownloadInvoice(b.id)}
//                           className="text-blue-600 underline"
//                         >
//                           Download
//                         </button>
//                       )}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={4} className="p-2 text-center text-gray-500">
//                     No bookings found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </>
//       )}

//       {/* Payments */}
//       {activeTab === "payments" && (
//         <div>
//           {(Array.isArray(pendingPayments) && pendingPayments.length === 0) ? (
//             <p>No pending payments</p>
//           ) : (
//             <table className="w-full border">
//               <thead className="bg-gray-100">
//                 <tr>
//                   <th className="p-2 border">Event</th>
//                   <th className="p-2 border">Amount</th>
//                   <th className="p-2 border">Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {(Array.isArray(pendingPayments) ? pendingPayments : []).map((p) => (
//                   <tr key={p.id}>
//                     <td className="p-2 border">{p.eventType?.name || ""}</td>
//                     <td className="p-2 border">{p.amount}</td>
//                     <td className="p-2 border">
//                       <button
//                         onClick={() => handlePay(p.id)}
//                         className="bg-green-500 text-white px-2 py-1 rounded"
//                       >
//                         Pay Now
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           )}
//         </div>
//       )}

//       {/* Profile */}
//       {activeTab === "profile" && (
//         <div className="space-y-4 max-w-lg">
//           <input
//             type="text"
//             className="border p-2 w-full"
//             value={profile.fullName || ""}
//             onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
//           />
//           <input
//             type="email"
//             className="border p-2 w-full"
//             value={profile.email || ""}
//             onChange={(e) => setProfile({ ...profile, email: e.target.value })}
//           />
//           <input
//             type="text"
//             className="border p-2 w-full"
//             value={profile.phone || ""}
//             onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
//           />
//           <button
//             onClick={handleProfileSave}
//             className="bg-blue-500 text-white px-4 py-2 rounded"
//           >
//             Save
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { format } from "date-fns";
import { toast } from "react-toastify";
import api from "../../api/axiosClient";

export default function CustomerDashboard() {
  const [bookings, _setBookings] = useState([]);
  function setBookings(val) {
    console.trace("setBookings called with:", val);
    _setBookings(val);
  }

  const [activeTab, setActiveTab] = useState("book");
  const [pendingPayments, setPendingPayments] = useState([]);
  const [profile, setProfile] = useState({});
  const [eventTypes, setEventTypes] = useState([]);
  const [formData, setFormData] = useState({
    eventTypeId: "",
    eventDate: "",
    budget: "",
    servicesNeeded: [],
    location: ""
  });

  useEffect(() => {
    fetchEventTypes();
    fetchBookings();
    fetchPendingPayments();
    fetchProfile();
  }, []);

  const fetchEventTypes = async () => {
    try {
      const { data } = await api.get("/event-types");
      setEventTypes(Array.isArray(data) ? data : []);
    } catch {
      toast.error("Failed to load event types");
      setEventTypes([]);
    }
  };

  const fetchBookings = async () => {
    try {
      const { data } = await api.get("/customer/my-bookings");
      console.log("Bookings fetched from API:", data);
      setBookings(Array.isArray(data) ? data : []);
    } catch {
      toast.error("Failed to load bookings");
    }
  };

  const fetchPendingPayments = async () => {
    try {
      const { data } = await api.get("/customer/payments/pending");
      setPendingPayments(Array.isArray(data) ? data : []);
    } catch {
      toast.error("Failed to load pending payments");
      setPendingPayments([]);
    }
  };

  const fetchProfile = async () => {
    try {
      const { data } = await api.get("/customer/profile");
      setProfile(data || {});
    } catch {
      toast.error("Failed to load profile");
      setProfile({});
    }
  };

  const handleBookEvent = async (e) => {
    e.preventDefault();
    if (!formData.eventTypeId || !formData.eventDate || !formData.budget) {
      toast.error("Please fill all required fields");
      return;
    }
    try {
      const payload = {
        eventTypeId: Number(formData.eventTypeId),
        eventDate: formData.eventDate,
        budget: formData.budget,
        servicesNeeded: formData.servicesNeeded,
        location: formData.location
      };
      await api.post("/customer/book-event", payload);
      toast.success("Event booked successfully");
      fetchBookings();
      setActiveTab("bookings");
      setFormData({
        eventTypeId: "",
        eventDate: "",
        budget: "",
        servicesNeeded: [],
        location: ""
      });
    } catch {
      toast.error("Failed to book event");
    }
  };

  const handlePay = async (invoiceId) => {
    toast.info("Processing payment...");
    try {
      await api.post(`/customer/pay/${invoiceId}`);
      toast.success("Payment successful");
      fetchPendingPayments();
      fetchBookings();
    } catch {
      toast.error("Payment failed");
    }
  };

  const handleDownloadInvoice = (invoiceId) => {
    window.open(`/customer/invoice/${invoiceId}`, "_blank");
  };

  const handleProfileSave = async () => {
    try {
      await api.put("/customer/profile", profile);
      toast.success("Profile updated");
    } catch {
      toast.error("Failed to update profile");
    }
  };

  return (
    <div className="p-6">
      {/* Tabs */}
      <div className="flex space-x-4 border-b mb-4">
        {[
          { id: "book", label: "Book Event" },
          { id: "bookings", label: "My Bookings" },
          { id: "payments", label: "Payments" },
          { id: "profile", label: "Profile" }
        ].map((tab) => (
          <button
            key={tab.id}
            className={`pb-2 ${
              activeTab === tab.id
                ? "border-b-2 border-blue-500 text-blue-600"
                : "text-gray-600"
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Book Event Form */}
      {activeTab === "book" && (
        <form className="space-y-4 max-w-lg" onSubmit={handleBookEvent}>
          <select
            className="border p-2 w-full"
            value={formData.eventTypeId}
            onChange={(e) => setFormData({ ...formData, eventTypeId: e.target.value })}
            required
          >
            <option value="" disabled>
              Select Event Type
            </option>
            {eventTypes.map((et) => (
              <option key={et.id} value={et.id}>
                {et.name}
              </option>
            ))}
          </select>
          <input
            type="date"
            className="border p-2 w-full"
            value={formData.eventDate}
            onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Budget"
            className="border p-2 w-full"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            required
            min="0"
            step="0.01"
          />
          <input
            type="text"
            placeholder="Services (comma separated)"
            className="border p-2 w-full"
            value={formData.servicesNeeded.join(", ")}
            onChange={(e) =>
              setFormData({
                ...formData,
                servicesNeeded: e.target.value.split(",").map((s) => s.trim())
              })
            }
          />
          <input
            type="text"
            placeholder="Location"
            className="border p-2 w-full"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          />
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
            Book Event
          </button>
        </form>
      )}

      {/* My Bookings */}
      {activeTab === "bookings" && (
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Event</th>
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Invoice</th>
            </tr>
          </thead>
          <tbody>
            {(Array.isArray(bookings) && bookings.length > 0) ? (
              bookings.map((b) => (
                <tr key={b.id}>
                  <td className="p-2 border">{b.eventTypeName || ""}</td>
                  <td className="p-2 border">
                    {b.eventDate ? format(new Date(b.eventDate), "yyyy-MM-dd") : ""}
                  </td>
                  <td className="p-2 border">{b.status}</td>
                  <td className="p-2 border">
                    {b.status === "COMPLETED" && (
                      <button
                        onClick={() => handleDownloadInvoice(b.id)}
                        className="text-blue-600 underline"
                      >
                        Download
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="p-2 text-center text-gray-500">
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      {/* Payments */}
      {activeTab === "payments" && (
        <div>
          {(Array.isArray(pendingPayments) && pendingPayments.length === 0) ? (
            <p>No pending payments</p>
          ) : (
            <table className="w-full border">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-2 border">Event</th>
                  <th className="p-2 border">Amount</th>
                  <th className="p-2 border">Action</th>
                </tr>
              </thead>
              <tbody>
                {(Array.isArray(pendingPayments) ? pendingPayments : []).map((p) => (
                  <tr key={p.id}>
                    <td className="p-2 border">{p.eventType?.name || ""}</td>
                    <td className="p-2 border">{p.amount}</td>
                    <td className="p-2 border">
                      <button
                        onClick={() => handlePay(p.id)}
                        className="bg-green-500 text-white px-2 py-1 rounded"
                      >
                        Pay Now
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Profile */}
      {activeTab === "profile" && (
        <div className="space-y-4 max-w-lg">
          <input
            type="text"
            className="border p-2 w-full"
            value={profile.fullName || ""}
            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
          />
          <input
            type="email"
            className="border p-2 w-full"
            value={profile.email || ""}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
          />
          <input
            type="text"
            className="border p-2 w-full"
            value={profile.phone || ""}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
          />
          <button
            onClick={handleProfileSave}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>
      )}
    </div>
  );
}
