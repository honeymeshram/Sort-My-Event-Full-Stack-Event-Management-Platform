// src/pages/vendor/VendorDashboard.jsx
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { toast } from "react-toastify";
import api from "../../api/axiosClient";

export default function VendorDashboard() {
  const [activeTab, setActiveTab] = useState("assigned");
  const [assignedEvents, setAssignedEvents] = useState([]);
  const [payments, setPayments] = useState([]);
  const [profile, setProfile] = useState({});

  useEffect(() => {
    fetchAssignedEvents();
    fetchPayments();
    fetchProfile();
  }, []);

  const fetchAssignedEvents = async () => {
    try {
      const { data } = await api.get("/vendor/assigned");
      setAssignedEvents(data);
    } catch {
      toast.error("Failed to load assigned events");
    }
  };

  const fetchPayments = async () => {
    try {
      const { data } = await api.get("/vendor/payments");
      setPayments(data);
    } catch {
      toast.error("Failed to load payments");
    }
  };

  const fetchProfile = async () => {
    try {
      const { data } = await api.get("/vendor/profile");
      setProfile(data);
    } catch {
      toast.error("Failed to load profile");
    }
  };

  const handleMarkCompleted = async (eventId) => {
    try {
      await api.post(`/vendor/complete/${eventId}`);
      toast.success("Marked as completed");
      fetchAssignedEvents();
    } catch {
      toast.error("Failed to mark event completed");
    }
  };

  const handleProfileSave = async () => {
    try {
      await api.put("/vendor/profile", profile);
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
          { id: "assigned", label: "Assigned Services" },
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

      {/* Assigned Services */}
      {activeTab === "assigned" && (
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Event</th>
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Service</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {assignedEvents.map((ev) => (
              <tr key={ev.id}>
                <td className="p-2 border">{ev.eventType}</td>
                <td className="p-2 border">
                  {format(new Date(ev.date), "yyyy-MM-dd")}
                </td>
                <td className="p-2 border">{ev.service}</td>
                <td className="p-2 border">{ev.status}</td>
                <td className="p-2 border">
                  {ev.status !== "COMPLETED" && (
                    <button
                      onClick={() => handleMarkCompleted(ev.id)}
                      className="bg-green-500 text-white px-2 py-1 rounded"
                    >
                      Mark Completed
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Payments */}
      {activeTab === "payments" && (
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Event</th>
              <th className="p-2 border">Amount</th>
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td className="p-2 border">{p.eventType}</td>
                <td className="p-2 border">{p.amount}</td>
                <td className="p-2 border">
                  {format(new Date(p.date), "yyyy-MM-dd")}
                </td>
                <td className="p-2 border">{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Profile */}
      {activeTab === "profile" && (
        <div className="space-y-4 max-w-lg">
          <input
            type="text"
            className="border p-2 w-full"
            value={profile.fullName || ""}
            onChange={(e) =>
              setProfile({ ...profile, fullName: e.target.value })
            }
          />
          <input
            type="email"
            className="border p-2 w-full"
            value={profile.email || ""}
            onChange={(e) =>
              setProfile({ ...profile, email: e.target.value })
            }
          />
          <input
            type="text"
            className="border p-2 w-full"
            value={profile.phone || ""}
            onChange={(e) =>
              setProfile({ ...profile, phone: e.target.value })
            }
          />
          <input
            type="text"
            className="border p-2 w-full"
            placeholder="Services (comma separated)"
            value={profile.services?.join(", ") || ""}
            onChange={(e) =>
              setProfile({
                ...profile,
                services: e.target.value.split(",").map((s) => s.trim())
              })
            }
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
