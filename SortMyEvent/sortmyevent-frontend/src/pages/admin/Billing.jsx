import { useState } from "react";
// import api from "../../api/axiosClient";

export default function Billing() {
  const [selectedEvent, setSelectedEvent] = useState(null);
  // const [events, setEvents] = useState([]);

  // useEffect(() => {
  //   api.get("/admin/events?status=APPROVED").then(({data}) => setEvents(data));
  // }, []);

  const generateInvoice = async () => {
    // const { data } = await api.post(`/admin/events/${selectedEvent}/invoice`, {}, { responseType: "blob" });
    // const url = URL.createObjectURL(new Blob([data]));
    // const a = document.createElement("a");
    // a.href = url; a.download = `invoice-${selectedEvent}.pdf`; a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Billing</h1>
      <div className="rounded-lg border bg-white p-4 space-y-4">
        <div className="flex gap-3 items-end">
          <div>
            <label className="block text-sm mb-1">Event</label>
            <select className="input min-w-64" value={selectedEvent||""} onChange={(e)=>setSelectedEvent(e.target.value)}>
              <option value="" disabled>Select approved event…</option>
              {/* {events.map(e => <option key={e.id} value={e.id}>{e.type} · {e.customerName}</option>)} */}
            </select>
          </div>
          <button disabled={!selectedEvent} className="btn-primary" onClick={generateInvoice}>
            Generate invoice (PDF)
          </button>
        </div>
      </div>
    </div>
  );
}
