import { useEffect, useState } from "react";
import api from "../../api/axiosClient";

export default function Events() {
  const [list, setList] = useState([]);

  useEffect(() => {
    // api.get("/admin/events?status=ALL").then(({data}) => setList(data));
  }, []);

  const approve = async (id) => {
    // await api.post(`/admin/events/${id}/approve`);
    // refresh list after
  };

  const assignVendor = async (eventId, vendorId) => {
    // await api.post(`/admin/events/${eventId}/assign-vendor`, { vendorId });
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Customer Events</h1>
      <div className="rounded-lg border bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-3 text-left">Event</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3">Budget</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map(e => (
              <tr key={e.id} className="border-b">
                <td className="p-3">{e.type}</td>
                <td className="p-3">{e.customerName}</td>
                <td className="p-3">₹{e.budget}</td>
                <td className="p-3">{e.status}</td>
                <td className="p-3 space-x-2">
                  <button className="btn-sm" onClick={() => approve(e.id)}>Approve</button>
                  <button className="btn-sm" onClick={() => assignVendor(e.id, /* vendorId */ 1)}>Assign vendor</button>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td className="p-4 text-center text-gray-500" colSpan={5}>No events yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
