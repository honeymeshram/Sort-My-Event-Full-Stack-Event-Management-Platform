import { useEffect, useState } from "react";
import api from "../../api/axiosClient";

export default function Vendors() {
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    // api.get("/admin/vendors").then(({data}) => setVendors(data));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Vendors</h1>
      <div className="rounded-lg border bg-white">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-3 text-left">Name</th>
              <th className="p-3">Services</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map(v => (
              <tr key={v.id} className="border-b">
                <td className="p-3">{v.companyName}</td>
                <td className="p-3">{(v.servicesProvided||[]).join(", ")}</td>
                <td className="p-3">{v.phone}</td>
                <td className="p-3">{v.active ? "Active" : "Inactive"}</td>
              </tr>
            ))}
            {vendors.length === 0 && (
              <tr><td colSpan={4} className="p-4 text-center text-gray-500">No vendors</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
