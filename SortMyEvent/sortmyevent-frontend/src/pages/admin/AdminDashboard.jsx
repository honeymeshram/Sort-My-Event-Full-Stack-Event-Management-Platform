
// // // import { useEffect, useMemo, useState } from "react";
// // // import { toast } from "react-toastify";
// // // import api from "../../api/axiosClient";
// // // import { useAuth } from "../../context/AuthContext";

// // // // ---------- Tabs ----------
// // // const TABS = ["Requests", "Events", "Vendors", "Billing", "Profile"];

// // // // ---------- Main Dashboard ----------
// // // export default function AdminDashboard() {
// // //   const { user } = useAuth();
// // //   const [tab, setTab] = useState(TABS[0]);

// // //   // Shared data
// // //   const [loading, setLoading] = useState(false);
// // //   const [requests, setRequests] = useState([]);     // pending events
// // //   const [events, setEvents] = useState([]);         // all events
// // //   const [vendors, setVendors] = useState([]);       // all vendors
// // //   const [invoices, setInvoices] = useState([]);     // recent invoices
// // //   const [profile, setProfile] = useState(null);     // admin profile

// // //   // Modals
// // //   const [assignModal, setAssignModal] = useState({ open:false, event:null });
// // //   const [invoiceModal, setInvoiceModal] = useState({ open:false, event:null });

// // //   const refreshRequests = async () => {
// // //     try {
// // //       const { data } = await api.get("/admin/events", { params: { status: "pending" }});
// // //       setRequests(data || []);
// // //     } catch (e) {
// // //       toast.error("Failed to load pending requests");
// // //     }
// // //   };
// // //   const refreshEvents = async () => {
// // //     try {
// // //       const { data } = await api.get("/admin/events");
// // //       setEvents(data || []);
// // //     } catch (e) {
// // //       toast.error("Failed to load events");
// // //     }
// // //   };
// // //   const refreshVendors = async () => {
// // //     try {
// // //       const { data } = await api.get("/admin/vendors");
// // //       setVendors(data || []);
// // //     } catch (e) {
// // //       toast.error("Failed to load vendors");
// // //     }
// // //   };
// // //   const refreshInvoices = async () => {
// // //     try {
// // //       const { data } = await api.get("/admin/invoices");
// // //       setInvoices(data || []);
// // //     } catch (e) {
// // //       toast.error("Failed to load invoices");
// // //     }
// // //   };
// // //   const loadProfile = async () => {
// // //     try {
// // //       const { data } = await api.get("/users/me");
// // //       setProfile(data);
// // //     } catch {
// // //       toast.error("Failed to load profile");
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     let mounted = true;
// // //     (async () => {
// // //       setLoading(true);
// // //       await Promise.allSettled([
// // //         refreshRequests(),
// // //         refreshEvents(),
// // //         refreshVendors(),
// // //         refreshInvoices(),
// // //         loadProfile(),
// // //       ]);
// // //       if (mounted) setLoading(false);
// // //     })();
// // //     return () => { mounted = false; };
// // //   }, []);

// // //   const approveEvent = async (id) => {
// // //     try {
// // //       await api.patch(`/admin/events/${id}/approve`);
// // //       toast.success("Event approved");
// // //       await Promise.all([refreshRequests(), refreshEvents()]);
// // //     } catch {
// // //       toast.error("Failed to approve");
// // //     }
// // //   };

// // //   const rejectEvent = async (id) => {
// // //     try {
// // //       await api.patch(`/admin/events/${id}/reject`);
// // //       toast.info("Event rejected");
// // //       await Promise.all([refreshRequests(), refreshEvents()]);
// // //     } catch {
// // //       toast.error("Failed to reject");
// // //     }
// // //   };

// // //   const openAssign = (evt) => setAssignModal({ open:true, event:evt });
// // //   const closeAssign = () => setAssignModal({ open:false, event:null });
// // //   const openInvoice = (evt) => setInvoiceModal({ open:true, event:evt });
// // //   const closeInvoice = () => setInvoiceModal({ open:false, event:null });

// // //   const header = (
// // //     <div className="bg-white border-b">
// // //       <div className="container-px py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
// // //         <div>
// // //           <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
// // //           <p className="text-sm text-gray-500">Welcome back, {user?.fullName || user?.username}</p>
// // //         </div>
// // //         <div className="flex flex-wrap gap-2">
// // //           {TABS.map(t => (
// // //             <button
// // //               key={t}
// // //               onClick={() => setTab(t)}
// // //               className={`px-3 py-2 rounded border text-sm ${
// // //                 tab === t ? "bg-gray-900 text-white" : "bg-white hover:bg-gray-100"
// // //               }`}
// // //             >
// // //               {t}
// // //             </button>
// // //           ))}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );

// // //   return (
// // //     <div className="min-h-[70vh]">
// // //       {header}

// // //       <div className="container-px py-6">
// // //         {loading && <div className="text-sm text-gray-500">Loading…</div>}

// // //         {tab === "Requests" && (
// // //           <RequestsPanel
// // //             items={requests}
// // //             onApprove={approveEvent}
// // //             onReject={rejectEvent}
// // //             onAssign={openAssign}
// // //           />
// // //         )}

// // //         {tab === "Events" && (
// // //           <EventsPanel
// // //             items={events}
// // //             onAssign={openAssign}
// // //             onGenerateInvoice={openInvoice}
// // //           />
// // //         )}

// // //         {tab === "Vendors" && (
// // //           <VendorsPanel vendors={vendors} />
// // //         )}

// // //         {tab === "Billing" && (
// // //           <BillingPanel invoices={invoices} />
// // //         )}

// // //         {tab === "Profile" && (
// // //           <ProfilePanel profile={profile} reload={loadProfile} />
// // //         )}
// // //       </div>

// // //       {assignModal.open && (
// // //         <AssignVendorModal
// // //           eventItem={assignModal.event}
// // //           vendors={vendors}
// // //           onClose={closeAssign}
// // //           onAssigned={async () => {
// // //             closeAssign();
// // //             await Promise.all([refreshEvents(), refreshRequests()]);
// // //           }}
// // //         />
// // //       )}

// // //       {invoiceModal.open && (
// // //         <InvoiceModal
// // //           eventItem={invoiceModal.event}
// // //           onClose={closeInvoice}
// // //           onGenerated={async () => {
// // //             closeInvoice();
// // //             await refreshInvoices();
// // //             await refreshEvents();
// // //           }}
// // //         />
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // // ---------- Panels ----------

// // // function RequestsPanel({ items, onApprove, onReject, onAssign }) {
// // //   return (
// // //     <Card>
// // //       <SectionTitle title="Pending Event Requests" subtitle="Approve, reject or assign vendors to services" />
// // //       {items.length === 0 ? (
// // //         <Empty text="No pending requests." />
// // //       ) : (
// // //         <div className="overflow-x-auto">
// // //           <table className="min-w-full text-sm">
// // //             <thead className="bg-gray-100 text-left">
// // //               <tr>
// // //                 <th>Request #</th>
// // //                 <th>Name</th>
// // //                 <th>Username</th>
// // //                 <th>Email</th>
// // //                 <th>Phone</th>
// // //                 <th>Address</th>
// // //                 <th>Event Type</th>
// // //                 <th>Date</th>
// // //                 <th>Budget</th>
// // //                 <th>Services</th>
// // //                 <th>Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {items.map((r) => (
// // //                 <tr key={r.id} className="border-b">
// // //                   <td>#{r.id}</td>
// // //                   <td>{r.customerFullName}</td>
// // //                   <td>{r.customerUsername}</td>
// // //                   <td>{r.customerEmail}</td>
// // //                   <td>{r.customerPhone}</td>
// // //                   <td>{r.customerAddress}</td>
// // //                   <td>{r.eventType}</td>
// // //                   <td>{formatDate(r.eventDate)}</td>
// // //                   <td>₹ {fmt(r.budget)}</td>
// // //                   <td>
// // //                     <div className="flex flex-wrap gap-1">
// // //                       {(r.servicesNeeded || []).map(s => <Badge key={s}>{s}</Badge>)}
// // //                     </div>
// // //                   </td>
// // //                   <td>
// // //                     <div className="flex gap-2">
// // //                       <Button onClick={() => onApprove(r.id)} intent="primary">Approve</Button>
// // //                       <Button onClick={() => onReject(r.id)} intent="ghost">Reject</Button>
// // //                       <Button onClick={() => onAssign(r)} intent="outline">Assign vendors</Button>
// // //                     </div>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       )}
// // //     </Card>
// // //   );
// // // }


// // // function EventsPanel({ items, onAssign, onGenerateInvoice }) {
// // //   return (
// // //     <Card>
// // //       <SectionTitle title="All Events" subtitle="Track status, vendor assignment, and invoices" />
// // //       {items.length === 0 ? (
// // //         <Empty text="No events yet." />
// // //       ) : (
// // //         <div className="overflow-x-auto">
// // //           <table className="min-w-full text-sm">
// // //             <thead className="bg-gray-100 text-left">
// // //               <tr>
// // //                 <th>Event #</th>
// // //                 <th>Customer</th>
// // //                 <th>Type</th>
// // //                 <th>Date</th>
// // //                 <th>Status</th>
// // //                 <th>Vendors</th>
// // //                 <th>Invoice</th>
// // //                 <th>Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {items.map((e) => (
// // //                 <tr key={e.id} className="border-b">
// // //                   <td>#{e.id}</td>
// // //                   <td>{e.customer?.fullName || e.customer?.username}</td>
// // //                   <td>{e.type}</td>
// // //                   <td>{formatDate(e.date)}</td>
// // //                   <td><StatusBadge status={e.status} /></td>
// // //                   <td>
// // //                     <div className="flex flex-wrap gap-1">
// // //                       {(e.assignedVendors || []).map(av => (
// // //                         <Badge key={`${av.vendorId}-${av.service}`}>
// // //                           {av.service}: {av.vendorName}
// // //                         </Badge>
// // //                       ))}
// // //                     </div>
// // //                   </td>
// // //                   <td>
// // //                     {e.invoice?.pdfUrl ? (
// // //                       <a className="text-blue-600 underline" href={e.invoice.pdfUrl} target="_blank" rel="noreferrer">
// // //                         Download PDF
// // //                       </a>
// // //                     ) : (
// // //                       <span className="text-gray-400">—</span>
// // //                     )}
// // //                   </td>
// // //                   <td>
// // //                     <div className="flex gap-2">
// // //                       <Button onClick={() => onAssign(e)} intent="outline">Assign vendors</Button>
// // //                       <Button onClick={() => onGenerateInvoice(e)} intent="primary">Generate invoice</Button>
// // //                     </div>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       )}
// // //     </Card>
// // //   );
// // // }

// // // function VendorsPanel({ vendors }) {
// // //   return (
// // //     <Card>
// // //       <SectionTitle title="Vendors" subtitle="All registered vendors and services" />
// // //       {vendors.length === 0 ? (
// // //         <Empty text="No vendors registered yet." />
// // //       ) : (
// // //         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
// // //           {vendors.map(v => (
// // //             <div key={v.id} className="border rounded-lg bg-white p-4">
// // //               <div className="font-medium">{v.companyName || v.fullName || v.username}</div>
// // //               <div className="text-xs text-gray-500">{v.email}</div>
// // //               <div className="mt-3">
// // //                 <div className="text-xs text-gray-500 mb-1">Services</div>
// // //                 <div className="flex flex-wrap gap-1">
// // //                   {(v.services || []).map(s => <Badge key={s}>{s}</Badge>)}
// // //                 </div>
// // //               </div>
// // //               <div className="mt-3 text-sm">
// // //                 Experience: {v.experienceYears ?? 0} yrs
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       )}
// // //     </Card>
// // //   );
// // // }

// // // function BillingPanel({ invoices }) {
// // //   return (
// // //     <Card>
// // //       <SectionTitle title="Billing & Invoices" subtitle="View and download invoices" />
// // //       {invoices.length === 0 ? (
// // //         <Empty text="No invoices yet." />
// // //       ) : (
// // //         <div className="overflow-x-auto">
// // //           <table className="min-w-full text-sm">
// // //             <thead className="bg-gray-100 text-left">
// // //               <tr>
// // //                 <th>Invoice #</th>
// // //                 <th>Event #</th>
// // //                 <th>Customer</th>
// // //                 <th>Total</th>
// // //                 <th>Status</th>
// // //                 <th>PDF</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {invoices.map(inv => (
// // //                 <tr key={inv.id} className="border-b">
// // //                   <td>#{inv.id}</td>
// // //                   <td>#{inv.eventId}</td>
// // //                   <td>{inv.customerName}</td>
// // //                   <td>₹ {fmt(inv.total)}</td>
// // //                   <td><StatusBadge status={inv.status} /></td>
// // //                   <td>
// // //                     {inv.pdfUrl ? (
// // //                       <a className="text-blue-600 underline" href={inv.pdfUrl} target="_blank" rel="noreferrer">
// // //                         Download
// // //                       </a>
// // //                     ) : <span className="text-gray-400">—</span>}
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       )}
// // //     </Card>
// // //   );
// // // }

// // // function ProfilePanel({ profile, reload }) {
// // //   const [form, setForm] = useState(() => ({
// // //     fullName: profile?.fullName || "",
// // //     email: profile?.email || "",
// // //     phone: profile?.phone || "",
// // //   }));
// // //   useEffect(() => {
// // //     setForm({
// // //       fullName: profile?.fullName || "",
// // //       email: profile?.email || "",
// // //       phone: profile?.phone || "",
// // //     });
// // //   }, [profile]);

// // //   const onSave = async () => {
// // //     try {
// // //       await api.put("/users/me", form);
// // //       toast.success("Profile updated");
// // //       await reload();
// // //     } catch {
// // //       toast.error("Failed to update profile");
// // //     }
// // //   };

// // //   return (
// // //     <Card>
// // //       <SectionTitle title="Profile" subtitle="View and update your details" />
// // //       <div className="grid md:grid-cols-2 gap-4">
// // //         <div>
// // //           <Label>Full Name</Label>
// // //           <input className="input" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })}/>
// // //         </div>
// // //         <div>
// // //           <Label>Email</Label>
// // //           <input className="input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}/>
// // //         </div>
// // //         <div>
// // //           <Label>Phone</Label>
// // //           <input className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}/>
// // //         </div>
// // //       </div>
// // //       <div className="mt-4">
// // //         <Button intent="primary" onClick={onSave}>Save changes</Button>
// // //       </div>
// // //     </Card>
// // //   );
// // // }

// // // // ---------- Modals ----------

// // // function AssignVendorModal({ eventItem, vendors, onClose, onAssigned }) {
// // //   // Use servicesNeeded from the event; fallback to [] if not present
// // //   const services = eventItem?.servicesNeeded || [];
// // //   // mapping of service name => vendorId
// // //   const [assignments, setAssignments] = useState(() =>
// // //     services.reduce((map, s) => ({ ...map, [s]: "" }), {})
// // //   );

// // //   const getFilteredVendors = (service) =>
// // //     vendors.filter((v) => (v.servicesProvided || v.services || []).includes(service));

// // //   const handleVendorChange = (service, vendorId) => {
// // //     setAssignments((prev) => ({ ...prev, [service]: vendorId }));
// // //   };

// // //   const handleAssign = async () => {
// // //     const toAssign = Object.entries(assignments)
// // //       .filter(([service, vendorId]) => vendorId)
// // //       .map(([service, vendorId]) => ({
// // //         eventId: eventItem.id,
// // //         service,
// // //         vendorId: Number(vendorId),
// // //       }));

// // //     if (toAssign.length === 0) {
// // //       toast.warn("Please assign at least one vendor.");
// // //       return;
// // //     }

// // //     try {
// // //       for (const assignment of toAssign) {
// // //         await api.post("/admin/assignments", assignment);
// // //       }
// // //       toast.success("Vendor(s) assigned successfully");
// // //       await onAssigned();
// // //       onClose();
// // //     } catch {
// // //       toast.error("Assignment failed");
// // //     }
// // //   };

// // //   if (services.length === 0) {
// // //     return (
// // //       <Modal onClose={onClose} title={`Assign vendor · Event #${eventItem?.id}`}>
// // //         <div className="text-sm text-gray-500 py-8 text-center">
// // //           No services to assign for this event.
// // //         </div>
// // //         <div className="flex justify-end gap-2 mt-2">
// // //           <Button intent="ghost" onClick={onClose}>Close</Button>
// // //         </div>
// // //       </Modal>
// // //     );
// // //   }

// // //   return (
// // //     <Modal onClose={onClose} title={`Assign vendor · Event #${eventItem?.id}`}>
// // //       <div className="grid gap-3">
// // //         {services.map((service) => (
// // //           <div key={service}>
// // //             <Label>{service}</Label>
// // //             <select
// // //               className="input"
// // //               value={assignments[service] || ""}
// // //               onChange={(e) => handleVendorChange(service, e.target.value)}
// // //             >
// // //               <option value="">Select a vendor</option>
// // //               {getFilteredVendors(service).map((v) => (
// // //                 <option key={v.id} value={v.id}>
// // //                   {(v.companyName || v.fullName || v.username)} — {(v.servicesProvided || v.services || []).join(", ")}
// // //                 </option>
// // //               ))}
// // //             </select>
// // //           </div>
// // //         ))}
// // //         <div className="flex justify-end gap-2 mt-2">
// // //           <Button intent="ghost" onClick={onClose}>Cancel</Button>
// // //           <Button intent="primary" onClick={handleAssign}>Assign Vendors</Button>
// // //         </div>
// // //       </div>
// // //     </Modal>
// // //   );
// // // }

// // // function InvoiceModal({ eventItem, onClose, onGenerated }) {
// // //   const [note, setNote] = useState("");
// // //   const [generating, setGenerating] = useState(false);

// // //   const submit = async () => {
// // //     setGenerating(true);
// // //     try {
// // //       await api.post(`/admin/events/${eventItem.id}/invoice`, { note });
// // //       toast.success("Invoice generated");
// // //       await onGenerated();
// // //     } catch {
// // //       toast.error("Failed to generate invoice");
// // //     } finally {
// // //       setGenerating(false);
// // //     }
// // //   };

// // //   return (
// // //     <Modal onClose={onClose} title={`Generate invoice · Event #${eventItem?.id}`}>
// // //       <div className="grid gap-3">
// // //         <div>
// // //           <Label>Internal note (optional)</Label>
// // //           <textarea className="input min-h-[100px]" value={note} onChange={e => setNote(e.target.value)} />
// // //         </div>
// // //         <div className="flex justify-end gap-2">
// // //           <Button intent="ghost" onClick={onClose}>Cancel</Button>
// // //           <Button intent="primary" disabled={generating} onClick={submit}>
// // //             {generating ? "Generating…" : "Generate"}
// // //           </Button>
// // //         </div>
// // //       </div>
// // //     </Modal>
// // //   );
// // // }

// // // // ---------- UI Atoms ----------
// // // function Card({ children }) {
// // //   return <div className="bg-white border rounded-lg p-4">{children}</div>;
// // // }
// // // function SectionTitle({ title, subtitle }) {
// // //   return (
// // //     <div className="mb-4">
// // //       <div className="text-lg font-semibold">{title}</div>
// // //       {subtitle && <div className="text-sm text-gray-500">{subtitle}</div>}
// // //     </div>
// // //   );
// // // }
// // // function Badge({ children }) {
// // //   return (
// // //     <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs bg-gray-50">
// // //       {children}
// // //     </span>
// // //   );
// // // }
// // // function StatusBadge({ status }) {
// // //   const map = {
// // //     PENDING: "bg-yellow-50 border-yellow-300 text-yellow-700",
// // //     APPROVED: "bg-blue-50 border-blue-300 text-blue-700",
// // //     COMPLETED: "bg-green-50 border-green-300 text-green-700",
// // //     REJECTED: "bg-red-50 border-red-300 text-red-700",
// // //     PAID: "bg-emerald-50 border-emerald-300 text-emerald-700",
// // //     UNPAID: "bg-gray-50 border-gray-300 text-gray-700",
// // //   };
// // //   const cls = map[status] || "bg-gray-50 border-gray-300 text-gray-700";
// // //   return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${cls}`}>{status}</span>;
// // // }
// // // function Label({ children }) {
// // //   return <div className="text-sm mb-1">{children}</div>;
// // // }
// // // function Button({ children, intent="default", ...props }) {
// // //   const base = "px-3 py-2 rounded text-sm border";
// // //   const cls = {
// // //     default: `${base} bg-white hover:bg-gray-50`,
// // //     primary: `${base} bg-gray-900 text-white hover:bg-black border-gray-900`,
// // //     outline: `${base} bg-white hover:bg-gray-50`,
// // //     ghost: `${base} bg-white text-gray-600 hover:bg-gray-50`,
// // //   }[intent];
// // //   return <button className={cls} {...props}>{children}</button>;
// // // }
// // // function Empty({ text }) {
// // //   return (
// // //     <div className="text-sm text-gray-500 py-8 text-center">{text}</div>
// // //   );
// // // }
// // // function Modal({ title, onClose, children }) {
// // //   return (
// // //     <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
// // //       <div className="absolute inset-0 bg-black/30" onClick={onClose} />
// // //       <div className="relative bg-white w-full md:max-w-lg rounded-t-lg md:rounded-lg border p-4">
// // //         <div className="flex items-center justify-between border-b pb-3">
// // //           <div className="font-medium">{title}</div>
// // //           <button className="text-sm text-gray-500" onClick={onClose}>✕</button>
// // //         </div>
// // //         <div className="pt-3">{children}</div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // ---------- utils ----------
// // // function fmt(n) {
// // //   if (n == null) return "0";
// // //   return Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
// // // }
// // // function formatDate(d) {
// // //   if (!d) return "—";
// // //   try {
// // //     return new Date(d).toLocaleDateString();
// // //   } catch {
// // //     return d;
// // //   }
// // // }



// // // import { useEffect, useState } from "react";
// // // import { toast } from "react-toastify";
// // // import api from "../../api/axiosClient";
// // // import { useAuth } from "../../context/AuthContext";

// // // // ---------- Tabs ----------
// // // const TABS = ["Requests", "Events", "Vendors", "Billing", "Profile"];

// // // // ---------- Main Dashboard ----------
// // // export default function AdminDashboard() {
// // //   const { user } = useAuth();
// // //   const [tab, setTab] = useState(TABS[0]);
// // //   const [loading, setLoading] = useState(false);
// // //   const [requests, setRequests] = useState([]);     // pending events
// // //   const [events, setEvents] = useState([]);         // all events
// // //   const [vendors, setVendors] = useState([]);       // all vendors
// // //   const [invoices, setInvoices] = useState([]);     // recent invoices
// // //   const [profile, setProfile] = useState(null);     // admin profile
// // //   const [assignModal, setAssignModal] = useState({ open:false, event:null });
// // //   const [invoiceModal, setInvoiceModal] = useState({ open:false, event:null });

// // //   const refreshRequests = async () => {
// // //     try {
// // //       const { data } = await api.get("/admin/events", { params: { status: "pending" } });
// // //       setRequests(data || []);
// // //     } catch (e) {
// // //       toast.error("Failed to load pending requests");
// // //     }
// // //   };
// // //   const refreshEvents = async () => {
// // //     try {
// // //       const { data } = await api.get("/admin/events");
// // //       setEvents(data || []);
// // //     } catch (e) {
// // //       toast.error("Failed to load events");
// // //     }
// // //   };
// // //   const refreshVendors = async () => {
// // //     try {
// // //       const { data } = await api.get("/admin/vendors");
// // //       setVendors(data || []);
// // //     } catch (e) {
// // //       toast.error("Failed to load vendors");
// // //     }
// // //   };
// // //   const refreshInvoices = async () => {
// // //     try {
// // //       const { data } = await api.get("/admin/invoices");
// // //       setInvoices(data || []);
// // //     } catch (e) {
// // //       toast.error("Failed to load invoices");
// // //     }
// // //   };
// // //   const loadProfile = async () => {
// // //     try {
// // //       const { data } = await api.get("/users/me");
// // //       setProfile(data);
// // //     } catch {
// // //       toast.error("Failed to load profile");
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     let mounted = true;
// // //     (async () => {
// // //       setLoading(true);
// // //       await Promise.allSettled([
// // //         refreshRequests(),
// // //         refreshEvents(),
// // //         refreshVendors(),
// // //         refreshInvoices(),
// // //         loadProfile(),
// // //       ]);
// // //       if (mounted) setLoading(false);
// // //     })();
// // //     return () => { mounted = false; };
// // //   }, []);

// // //   const approveEvent = async (id) => {
// // //     try {
// // //       await api.patch(`/admin/events/${id}/approve`);
// // //       toast.success("Event approved");
// // //       await Promise.all([refreshRequests(), refreshEvents()]);
// // //     } catch {
// // //       toast.error("Failed to approve");
// // //     }
// // //   };

// // //   const rejectEvent = async (id) => {
// // //     try {
// // //       await api.patch(`/admin/events/${id}/reject`);
// // //       toast.info("Event rejected");
// // //       await Promise.all([refreshRequests(), refreshEvents()]);
// // //     } catch {
// // //       toast.error("Failed to reject");
// // //     }
// // //   };

// // //   const openAssign = (evt) => setAssignModal({ open:true, event:evt });
// // //   const closeAssign = () => setAssignModal({ open:false, event:null });
// // //   const openInvoice = (evt) => setInvoiceModal({ open:true, event:evt });
// // //   const closeInvoice = () => setInvoiceModal({ open:false, event:null });

// // //   const header = (
// // //     <div className="bg-white border-b">
// // //       <div className="container-px py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
// // //         <div>
// // //           <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
// // //           <p className="text-sm text-gray-500">Welcome back, {user?.fullName || user?.username}</p>
// // //         </div>
// // //         <div className="flex flex-wrap gap-2">
// // //           {TABS.map(t => (
// // //             <button
// // //               key={t}
// // //               onClick={() => setTab(t)}
// // //               className={`px-3 py-2 rounded border text-sm ${
// // //                 tab === t ? "bg-gray-900 text-white" : "bg-white hover:bg-gray-100"
// // //               }`}
// // //             >
// // //               {t}
// // //             </button>
// // //           ))}
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );

// // //   return (
// // //     <div className="min-h-[70vh]">
// // //       {header}
// // //       <div className="container-px py-6">
// // //         {loading && <div className="text-sm text-gray-500">Loading…</div>}
// // //         {tab === "Requests" && (
// // //           <RequestsPanel
// // //             items={requests}
// // //             onApprove={approveEvent}
// // //             onReject={rejectEvent}
// // //             onAssign={openAssign}
// // //           />
// // //         )}
// // //         {tab === "Events" && (
// // //           <EventsPanel
// // //             items={events}
// // //             onAssign={openAssign}
// // //             onGenerateInvoice={openInvoice}
// // //           />
// // //         )}
// // //         {tab === "Vendors" && <VendorsPanel vendors={vendors} />}
// // //         {tab === "Billing" && <BillingPanel invoices={invoices} />}
// // //         {tab === "Profile" && <ProfilePanel profile={profile} reload={loadProfile} />}
// // //       </div>
// // //       {assignModal.open && (
// // //         <AssignVendorModal
// // //           eventItem={assignModal.event}
// // //           vendors={vendors}
// // //           onClose={closeAssign}
// // //           onAssigned={async () => {
// // //             closeAssign();
// // //             await Promise.all([refreshEvents(), refreshRequests()]);
// // //           }}
// // //         />
// // //       )}
// // //       {invoiceModal.open && (
// // //         <InvoiceModal
// // //           eventItem={invoiceModal.event}
// // //           onClose={closeInvoice}
// // //           onGenerated={async () => {
// // //             closeInvoice();
// // //             await refreshInvoices();
// // //             await refreshEvents();
// // //           }}
// // //         />
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // // ---------- Panels ----------

// // // function RequestsPanel({ items, onApprove, onReject, onAssign }) {
// // //   return (
// // //     <Card>
// // //       <SectionTitle title="Pending Event Requests" subtitle="Approve, reject or assign vendors to services" />
// // //       {items.length === 0 ? (
// // //         <Empty text="No pending requests." />
// // //       ) : (
// // //         <div className="overflow-x-auto">
// // //           <table className="min-w-full text-sm">
// // //             <thead className="bg-gray-100 text-left">
// // //               <tr>
// // //                 <th>Request #</th>
// // //                 <th>Name</th>
// // //                 <th>Username</th>
// // //                 <th>Email</th>
// // //                 <th>Phone</th>
// // //                 <th>Address</th>
// // //                 <th>Event Type</th>
// // //                 <th>Date</th>
// // //                 <th>Budget</th>
// // //                 <th>Services</th>
// // //                 <th>Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {items.map((r) => (
// // //                 <tr key={r.id} className="border-b">
// // //                   <td>#{r.id}</td>
// // //                   <td>{r.customerFullName}</td>
// // //                   <td>{r.customerUsername}</td>
// // //                   <td>{r.customerEmail}</td>
// // //                   <td>{r.customerPhone}</td>
// // //                   <td>{r.customerAddress}</td>
// // //                   <td>{r.eventType}</td>
// // //                   <td>{formatDate(r.eventDate)}</td>
// // //                   <td>₹ {fmt(r.budget)}</td>
// // //                   <td>
// // //                     <div className="flex flex-wrap gap-1">
// // //                       {(r.servicesNeeded || []).map(s => <Badge key={s}>{s}</Badge>)}
// // //                     </div>
// // //                   </td>
// // //                   <td>
// // //                     <div className="flex gap-2">
// // //                       <Button onClick={() => onApprove(r.id)} intent="primary">Approve</Button>
// // //                       <Button onClick={() => onReject(r.id)} intent="ghost">Reject</Button>
// // //                       <Button onClick={() => onAssign(r)} intent="outline">Assign vendors</Button>
// // //                     </div>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       )}
// // //     </Card>
// // //   );
// // // }

// // // function EventsPanel({ items, onAssign, onGenerateInvoice }) {
// // //   return (
// // //     <Card>
// // //       <SectionTitle title="All Events" subtitle="Track status, vendor assignment, and invoices" />
// // //       {items.length === 0 ? (
// // //         <Empty text="No events yet." />
// // //       ) : (
// // //         <div className="overflow-x-auto">
// // //           <table className="min-w-full text-sm">
// // //             <thead className="bg-gray-100 text-left">
// // //               <tr>
// // //                 <th>Event #</th>
// // //                 <th>Name</th>
// // //                 <th>Username</th>
// // //                 <th>Email</th>
// // //                 <th>Phone</th>
// // //                 <th>Address</th>
// // //                 <th>Type</th>
// // //                 <th>Date</th>
// // //                 <th>Status</th>
// // //                 <th>Budget</th>
// // //                 <th>Services</th>
// // //                 <th>Vendors</th>
// // //                 <th>Invoice</th>
// // //                 <th>Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {items.map((e) => (
// // //                 <tr key={e.id} className="border-b">
// // //                   <td>#{e.id}</td>
// // //                   <td>{e.customerFullName}</td>
// // //                   <td>{e.customerUsername}</td>
// // //                   <td>{e.customerEmail}</td>
// // //                   <td>{e.customerPhone}</td>
// // //                   <td>{e.customerAddress}</td>
// // //                   <td>{e.eventType}</td>
// // //                   <td>{formatDate(e.eventDate)}</td>
// // //                   <td><StatusBadge status={e.status} /></td>
// // //                   <td>₹ {fmt(e.budget)}</td>
// // //                   <td>
// // //                     <div className="flex flex-wrap gap-1">
// // //                       {(e.servicesNeeded || []).map(s => <Badge key={s}>{s}</Badge>)}
// // //                     </div>
// // //                   </td>
// // //                   <td>
// // //                     <div className="flex flex-wrap gap-1">
// // //                       {(e.assignedVendors || []).map(av => (
// // //                         <Badge key={`${av.vendorId}-${av.service}`}>
// // //                           {av.service}: {av.vendorName}
// // //                         </Badge>
// // //                       ))}
// // //                     </div>
// // //                   </td>
// // //                   <td>
// // //                     {e.invoice?.pdfUrl ? (
// // //                       <a className="text-blue-600 underline" href={e.invoice.pdfUrl} target="_blank" rel="noreferrer">
// // //                         Download PDF
// // //                       </a>
// // //                     ) : (
// // //                       <span className="text-gray-400">—</span>
// // //                     )}
// // //                     <br />
// // //                     {e.invoice ? (
// // //                       <>
// // //                         <span>Status: </span>
// // //                         <StatusBadge status={e.invoice.status} />
// // //                         <br />
// // //                         <span>₹{fmt(e.invoice.total)}</span>
// // //                       </>
// // //                     ) : null}
// // //                   </td>
// // //                   <td>
// // //                     <div className="flex gap-2">
// // //                       <Button onClick={() => onAssign(e)} intent="outline">Assign vendors</Button>
// // //                       <Button onClick={() => onGenerateInvoice(e)} intent="primary">Generate invoice</Button>
// // //                     </div>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       )}
// // //     </Card>
// // //   );
// // // }

// // // function VendorsPanel({ vendors }) {
// // //   return (
// // //     <Card>
// // //       <SectionTitle title="Vendors" subtitle="All registered vendors and services" />
// // //       {vendors.length === 0 ? (
// // //         <Empty text="No vendors registered yet." />
// // //       ) : (
// // //         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
// // //           {vendors.map(v => (
// // //             <div key={v.id} className="border rounded-lg bg-white p-4">
// // //               <div className="font-medium">{v.companyName || v.fullName || v.username}</div>
// // //               <div className="text-xs text-gray-500">{v.email}</div>
// // //               <div className="mt-3">
// // //                 <div className="text-xs text-gray-500 mb-1">Services</div>
// // //                 <div className="flex flex-wrap gap-1">
// // //                   {(v.services || []).map(s => <Badge key={s}>{s}</Badge>)}
// // //                 </div>
// // //               </div>
// // //               <div className="mt-3 text-sm">
// // //                 Experience: {v.experienceYears ?? 0} yrs
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       )}
// // //     </Card>
// // //   );
// // // }

// // // function BillingPanel({ invoices }) {
// // //   return (
// // //     <Card>
// // //       <SectionTitle title="Billing & Invoices" subtitle="View and download invoices" />
// // //       {invoices.length === 0 ? (
// // //         <Empty text="No invoices yet." />
// // //       ) : (
// // //         <div className="overflow-x-auto">
// // //           <table className="min-w-full text-sm">
// // //             <thead className="bg-gray-100 text-left">
// // //               <tr>
// // //                 <th>Invoice #</th>
// // //                 <th>Event #</th>
// // //                 <th>Customer</th>
// // //                 <th>Total</th>
// // //                 <th>Status</th>
// // //                 <th>PDF</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {invoices.map(inv => (
// // //                 <tr key={inv.id} className="border-b">
// // //                   <td>#{inv.id}</td>
// // //                   <td>#{inv.eventId}</td>
// // //                   <td>{inv.customerName}</td>
// // //                   <td>₹ {fmt(inv.total)}</td>
// // //                   <td><StatusBadge status={inv.status} /></td>
// // //                   <td>
// // //                     {inv.pdfUrl ? (
// // //                       <a className="text-blue-600 underline" href={inv.pdfUrl} target="_blank" rel="noreferrer">
// // //                         Download
// // //                       </a>
// // //                     ) : <span className="text-gray-400">—</span>}
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       )}
// // //     </Card>
// // //   );
// // // }

// // // function ProfilePanel({ profile, reload }) {
// // //   const [form, setForm] = useState(() => ({
// // //     fullName: profile?.fullName || "",
// // //     email: profile?.email || "",
// // //     phone: profile?.phone || "",
// // //   }));
// // //   useEffect(() => {
// // //     setForm({
// // //       fullName: profile?.fullName || "",
// // //       email: profile?.email || "",
// // //       phone: profile?.phone || "",
// // //     });
// // //   }, [profile]);
// // //   const onSave = async () => {
// // //     try {
// // //       await api.put("/users/me", form);
// // //       toast.success("Profile updated");
// // //       await reload();
// // //     } catch {
// // //       toast.error("Failed to update profile");
// // //     }
// // //   };
// // //   return (
// // //     <Card>
// // //       <SectionTitle title="Profile" subtitle="View and update your details" />
// // //       <div className="grid md:grid-cols-2 gap-4">
// // //         <div>
// // //           <Label>Full Name</Label>
// // //           <input className="input" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })}/>
// // //         </div>
// // //         <div>
// // //           <Label>Email</Label>
// // //           <input className="input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}/>
// // //         </div>
// // //         <div>
// // //           <Label>Phone</Label>
// // //           <input className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}/>
// // //         </div>
// // //       </div>
// // //       <div className="mt-4">
// // //         <Button intent="primary" onClick={onSave}>Save changes</Button>
// // //       </div>
// // //     </Card>
// // //   );
// // // }

// // // function AssignVendorModal({ eventItem, vendors, onClose, onAssigned }) {
// // //   // Use servicesNeeded from the event; fallback to [] if not present
// // //   const services = eventItem?.servicesNeeded || [];
// // //   // mapping of service name => vendorId
// // //   const [assignments, setAssignments] = useState(() =>
// // //     services.reduce((map, s) => ({ ...map, [s]: "" }), {})
// // //   );

// // //   const getFilteredVendors = (service) =>
// // //     vendors.filter((v) => (v.servicesProvided || v.services || []).includes(service));

// // //   const handleVendorChange = (service, vendorId) => {
// // //     setAssignments((prev) => ({ ...prev, [service]: vendorId }));
// // //   };

// // //   const handleAssign = async () => {
// // //     const toAssign = Object.entries(assignments)
// // //       .filter(([service, vendorId]) => vendorId)
// // //       .map(([service, vendorId]) => ({
// // //         eventId: eventItem.id,
// // //         service,
// // //         vendorId: Number(vendorId),
// // //       }));

// // //     if (toAssign.length === 0) {
// // //       toast.warn("Please assign at least one vendor.");
// // //       return;
// // //     }

// // //     try {
// // //       for (const assignment of toAssign) {
// // //         await api.post("/admin/assignments", assignment);
// // //       }
// // //       toast.success("Vendor(s) assigned successfully");
// // //       await onAssigned();
// // //       onClose();
// // //     } catch {
// // //       toast.error("Assignment failed");
// // //     }
// // //   };

// // //   if (services.length === 0) {
// // //     return (
// // //       <Modal onClose={onClose} title={`Assign vendor · Event #${eventItem?.id}`}>
// // //         <div className="text-sm text-gray-500 py-8 text-center">
// // //           No services to assign for this event.
// // //         </div>
// // //         <div className="flex justify-end gap-2 mt-2">
// // //           <Button intent="ghost" onClick={onClose}>Close</Button>
// // //         </div>
// // //       </Modal>
// // //     );
// // //   }

// // //   return (
// // //     <Modal onClose={onClose} title={`Assign vendor · Event #${eventItem?.id}`}>
// // //       <div className="grid gap-3">
// // //         {services.map((service) => (
// // //           <div key={service}>
// // //             <Label>{service}</Label>
// // //             <select
// // //               className="input"
// // //               value={assignments[service] || ""}
// // //               onChange={(e) => handleVendorChange(service, e.target.value)}
// // //             >
// // //               <option value="">Select a vendor</option>
// // //               {getFilteredVendors(service).map((v) => (
// // //                 <option key={v.id} value={v.id}>
// // //                   {(v.companyName || v.fullName || v.username)} — {(v.servicesProvided || v.services || []).join(", ")}
// // //                 </option>
// // //               ))}
// // //             </select>
// // //           </div>
// // //         ))}
// // //         <div className="flex justify-end gap-2 mt-2">
// // //           <Button intent="ghost" onClick={onClose}>Cancel</Button>
// // //           <Button intent="primary" onClick={handleAssign}>Assign Vendors</Button>
// // //         </div>
// // //       </div>
// // //     </Modal>
// // //   );
// // // }

// // // function InvoiceModal({ eventItem, onClose, onGenerated }) {
// // //   const [note, setNote] = useState("");
// // //   const [generating, setGenerating] = useState(false);

// // //   const submit = async () => {
// // //     setGenerating(true);
// // //     try {
// // //       await api.post(`/admin/events/${eventItem.id}/invoice`, { note });
// // //       toast.success("Invoice generated");
// // //       await onGenerated();
// // //     } catch {
// // //       toast.error("Failed to generate invoice");
// // //     } finally {
// // //       setGenerating(false);
// // //     }
// // //   };

// // //   return (
// // //     <Modal onClose={onClose} title={`Generate invoice · Event #${eventItem?.id}`}>
// // //       <div className="grid gap-3">
// // //         <div>
// // //           <Label>Internal note (optional)</Label>
// // //           <textarea className="input min-h-[100px]" value={note} onChange={e => setNote(e.target.value)} />
// // //         </div>
// // //         <div className="flex justify-end gap-2">
// // //           <Button intent="ghost" onClick={onClose}>Cancel</Button>
// // //           <Button intent="primary" disabled={generating} onClick={submit}>
// // //             {generating ? "Generating…" : "Generate"}
// // //           </Button>
// // //         </div>
// // //       </div>
// // //     </Modal>
// // //   );
// // // }

// // // // ---------- UI Atoms ----------
// // // function Card({ children }) {
// // //   return <div className="bg-white border rounded-lg p-4">{children}</div>;
// // // }
// // // function SectionTitle({ title, subtitle }) {
// // //   return (
// // //     <div className="mb-4">
// // //       <div className="text-lg font-semibold">{title}</div>
// // //       {subtitle && <div className="text-sm text-gray-500">{subtitle}</div>}
// // //     </div>
// // //   );
// // // }
// // // function Badge({ children }) {
// // //   return (
// // //     <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs bg-gray-50">
// // //       {children}
// // //     </span>
// // //   );
// // // }
// // // function StatusBadge({ status }) {
// // //   const map = {
// // //     PENDING: "bg-yellow-50 border-yellow-300 text-yellow-700",
// // //     APPROVED: "bg-blue-50 border-blue-300 text-blue-700",
// // //     COMPLETED: "bg-green-50 border-green-300 text-green-700",
// // //     REJECTED: "bg-red-50 border-red-300 text-red-700",
// // //     PAID: "bg-emerald-50 border-emerald-300 text-emerald-700",
// // //     UNPAID: "bg-gray-50 border-gray-300 text-gray-700",
// // //   };
// // //   const cls = map[status] || "bg-gray-50 border-gray-300 text-gray-700";
// // //   return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${cls}`}>{status}</span>;
// // // }
// // // function Label({ children }) {
// // //   return <div className="text-sm mb-1">{children}</div>;
// // // }
// // // function Button({ children, intent="default", ...props }) {
// // //   const base = "px-3 py-2 rounded text-sm border";
// // //   const cls = {
// // //     default: `${base} bg-white hover:bg-gray-50`,
// // //     primary: `${base} bg-gray-900 text-white hover:bg-black border-gray-900`,
// // //     outline: `${base} bg-white hover:bg-gray-50`,
// // //     ghost: `${base} bg-white text-gray-600 hover:bg-gray-50`,
// // //   }[intent];
// // //   return <button className={cls} {...props}>{children}</button>;
// // // }
// // // function Empty({ text }) {
// // //   return (
// // //     <div className="text-sm text-gray-500 py-8 text-center">{text}</div>
// // //   );
// // // }
// // // function Modal({ title, onClose, children }) {
// // //   return (
// // //     <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
// // //       <div className="absolute inset-0 bg-black/30" onClick={onClose} />
// // //       <div className="relative bg-white w-full md:max-w-lg rounded-t-lg md:rounded-lg border p-4">
// // //         <div className="flex items-center justify-between border-b pb-3">
// // //           <div className="font-medium">{title}</div>
// // //           <button className="text-sm text-gray-500" onClick={onClose}>✕</button>
// // //         </div>
// // //         <div className="pt-3">{children}</div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // ---------- utils ----------
// // // function fmt(n) {
// // //   if (n == null) return "0";
// // //   return Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
// // // }
// // // function formatDate(d) {
// // //   if (!d) return "—";
// // //   try {
// // //     return new Date(d).toLocaleDateString();
// // //   } catch {
// // //     return d;
// // //   }
// // // }


// // import { useEffect, useState } from "react";
// // import { toast } from "react-toastify";
// // import api from "../../api/axiosClient";
// // import { useAuth } from "../../context/AuthContext";

// // // ---------- Tabs ----------
// // const TABS = ["Requests", "Events", "Vendors", "Billing", "Profile"];

// // // ---------- Main Dashboard ----------
// // export default function AdminDashboard() {
// //   const { user } = useAuth();
// //   const [tab, setTab] = useState(TABS[0]);
// //   const [loading, setLoading] = useState(false);
// //   const [requests, setRequests] = useState([]);     // pending events
// //   const [events, setEvents] = useState([]);         // all events
// //   const [vendors, setVendors] = useState([]);       // all vendors
// //   const [invoices, setInvoices] = useState([]);     // invoices
// //   const [profile, setProfile] = useState(null);     // admin profile
// //   const [assignModal, setAssignModal] = useState({ open:false, event:null });
// //   const [invoiceModal, setInvoiceModal] = useState({ open:false, event:null });

// //   const refreshRequests = async () => {
// //     try {
// //       const { data } = await api.get("/admin/events/pending");
// //       setRequests(data || []);
// //     } catch (e) {
// //       toast.error("Failed to load pending requests");
// //     }
// //   };

// //   const refreshEvents = async () => {
// //     try {
// //       const { data } = await api.get("/admin/events");
// //       setEvents(data || []);
// //     } catch (e) {
// //       toast.error("Failed to load events");
// //     }
// //   };

// //   const refreshVendors = async () => {
// //     try {
// //       const { data } = await api.get("/admin/vendors");
// //       setVendors(data || []);
// //     } catch (e) {
// //       toast.error("Failed to load vendors");
// //     }
// //   };

// //   const refreshInvoices = async () => {
// //     try {
// //       const { data } = await api.get("/admin/invoices");
// //       setInvoices(data || []);
// //     } catch (e) {
// //       toast.error("Failed to load invoices");
// //     }
// //   };

// //   const loadProfile = async () => {
// //     try {
// //       const { data } = await api.get("/users/me");
// //       setProfile(data);
// //     } catch {
// //       toast.error("Failed to load profile");
// //     }
// //   };

// //   useEffect(() => {
// //     let mounted = true;
// //     (async () => {
// //       setLoading(true);
// //       await Promise.allSettled([
// //         refreshRequests(),
// //         refreshEvents(),
// //         refreshVendors(),
// //         refreshInvoices(),
// //         loadProfile(),
// //       ]);
// //       if (mounted) setLoading(false);
// //     })();
// //     return () => { mounted = false; };
// //   }, []);

// //   const approveEvent = async (id) => {
// //     try {
// //       await api.patch(`/admin/events/${id}/approve`);
// //       toast.success("Event approved");
// //       await Promise.all([refreshRequests(), refreshEvents()]);
// //     } catch {
// //       toast.error("Failed to approve");
// //     }
// //   };

// //   const rejectEvent = async (id) => {
// //     try {
// //       await api.patch(`/admin/events/${id}/reject`);
// //       toast.info("Event rejected");
// //       await Promise.all([refreshRequests(), refreshEvents()]);
// //     } catch {
// //       toast.error("Failed to reject");
// //     }
// //   };

// //   const openAssign = (evt) => setAssignModal({ open:true, event:evt });
// //   const closeAssign = () => setAssignModal({ open:false, event:null });

// //   const openInvoice = (evt) => setInvoiceModal({ open:true, event:evt });
// //   const closeInvoice = () => setInvoiceModal({ open:false, event:null });

// //   const header = (
// //     <div className="bg-white border-b">
// //       <div className="container-px py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
// //         <div>
// //           <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
// //           <p className="text-sm text-gray-500">Welcome back, {user?.fullName || user?.username}</p>
// //         </div>
// //         <div className="flex flex-wrap gap-2">
// //           {TABS.map(t => (
// //             <button
// //               key={t}
// //               onClick={() => setTab(t)}
// //               className={`px-3 py-2 rounded border text-sm ${
// //                 tab === t ? "bg-gray-900 text-white" : "bg-white hover:bg-gray-100"
// //               }`}
// //             >
// //               {t}
// //             </button>
// //           ))}
// //         </div>
// //       </div>
// //     </div>
// //   );

// //   return (
// //     <div className="min-h-[70vh]">
// //       {header}
// //       <div className="container-px py-6">
// //         {loading && <div className="text-sm text-gray-500">Loading…</div>}

// //         {tab === "Requests" && (
// //           <RequestsPanel
// //             items={requests}
// //             onApprove={approveEvent}
// //             onReject={rejectEvent}
// //             onAssign={openAssign}
// //           />
// //         )}

// //         {tab === "Events" && (
// //           <EventsPanel
// //             items={events}
// //             onAssign={openAssign}
// //             onGenerateInvoice={openInvoice}
// //           />
// //         )}

// //         {tab === "Vendors" && <VendorsPanel vendors={vendors} />}

// //         {tab === "Billing" && <BillingPanel invoices={invoices} />}

// //         {tab === "Profile" && <ProfilePanel profile={profile} reload={loadProfile} />}
// //       </div>

// //       {assignModal.open && (
// //         <AssignVendorModal
// //           eventItem={assignModal.event}
// //           vendors={vendors}
// //           onClose={closeAssign}
// //           onAssigned={async () => {
// //             closeAssign();
// //             await Promise.all([refreshEvents(), refreshRequests()]);
// //           }}
// //         />
// //       )}

// //       {invoiceModal.open && (
// //         <InvoiceModal
// //           eventItem={invoiceModal.event}
// //           onClose={closeInvoice}
// //           onGenerated={async () => {
// //             closeInvoice();
// //             await refreshInvoices();
// //             await refreshEvents();
// //           }}
// //         />
// //       )}
// //     </div>
// //   );
// // }

// // // ---------- Panels ----------

// // function RequestsPanel({ items, onApprove, onReject, onAssign }) {
// //   return (
// //     <Card>
// //       <SectionTitle title="Pending Event Requests" subtitle="Approve, reject or assign vendors to services" />
// //       {items.length === 0 ? (
// //         <Empty text="No pending requests." />
// //       ) : (
// //         <div className="overflow-x-auto">
// //           <table className="min-w-full text-sm">
// //             <thead className="bg-gray-100 text-left">
// //               <tr>
// //                 <th>Request #</th>
// //                 <th>Name</th>
// //                 <th>Username</th>
// //                 <th>Email</th>
// //                 <th>Phone</th>
// //                 <th>Address</th>
// //                 <th>Event Type</th>
// //                 <th>Date</th>
// //                 <th>Budget</th>
// //                 <th>Services</th>
// //                 <th>Actions</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {items.map((r) => (
// //                 <tr key={r.id} className="border-b">
// //                   <td>#{r.id}</td>
// //                   <td>{r.customerFullName}</td>
// //                   <td>{r.customerUsername}</td>
// //                   <td>{r.customerEmail}</td>
// //                   <td>{r.customerPhone}</td>
// //                   <td>{r.customerAddress}</td>
// //                   <td>{r.eventType}</td>
// //                   <td>{formatDate(r.eventDate)}</td>
// //                   <td>₹ {fmt(r.budget)}</td>
// //                   <td>
// //                     <div className="flex flex-wrap gap-1">
// //                       {(r.servicesNeeded || []).map(s => <Badge key={s}>{s}</Badge>)}
// //                     </div>
// //                   </td>
// //                   <td>
// //                     <div className="flex gap-2">
// //                       <Button onClick={() => onApprove(r.id)} intent="primary">Approve</Button>
// //                       <Button onClick={() => onReject(r.id)} intent="ghost">Reject</Button>
// //                       <Button onClick={() => onAssign(r)} intent="outline">Assign vendors</Button>
// //                     </div>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}
// //     </Card>
// //   );
// // }


// // function EventsPanel({ items, onAssign, onGenerateInvoice }) {
// //   return (
// //     <Card>
// //       <SectionTitle title="All Events" subtitle="Track status, vendor assignment, and invoices" />
// //       {items.length === 0 ? (
// //         <Empty text="No events yet." />
// //       ) : (
// //         <div className="overflow-x-auto">
// //           <table className="min-w-full text-sm">
// //             <thead className="bg-gray-100 text-left">
// //               <tr>
// //                 <th>Event #</th>
// //                 <th>Name</th>
// //                 <th>Username</th>
// //                 <th>Email</th>
// //                 <th>Phone</th>
// //                 <th>Address</th>
// //                 <th>Type</th>
// //                 <th>Date</th>
// //                 <th>Status</th>
// //                 <th>Budget</th>
// //                 <th>Services</th>
// //                 <th>Vendors</th>
// //                 <th>Invoice</th>
// //                 <th>Actions</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {items.map((e) => (
// //                 <tr key={e.id} className="border-b">
// //                   <td>#{e.id}</td>
// //                   <td>{e.customerFullName}</td>
// //                   <td>{e.customerUsername}</td>
// //                   <td>{e.customerEmail}</td>
// //                   <td>{e.customerPhone}</td>
// //                   <td>{e.customerAddress}</td>
// //                   <td>{e.eventType}</td>
// //                   <td>{formatDate(e.eventDate)}</td>
// //                   <td><StatusBadge status={e.status} /></td>
// //                   <td>₹ {fmt(e.budget)}</td>
// //                   <td>
// //                     <div className="flex flex-wrap gap-1">
// //                       {(e.servicesNeeded || []).map(s => <Badge key={s}>{s}</Badge>)}
// //                     </div>
// //                   </td>
// //                   <td>
// //                     <div className="flex flex-wrap gap-1">
// //                       {(e.assignedVendors || []).map(av => (
// //                         <Badge key={`${av.vendorId}-${av.service}`}>
// //                           {av.service}: {av.vendorName}
// //                         </Badge>
// //                       ))}
// //                     </div>
// //                   </td>
// //                   <td>
// //                     {e.invoice?.pdfUrl ? (
// //                       <a className="text-blue-600 underline" href={e.invoice.pdfUrl} target="_blank" rel="noreferrer">
// //                         Download PDF
// //                       </a>
// //                     ) : (
// //                       <span className="text-gray-400">—</span>
// //                     )}
// //                     <br />
// //                     {e.invoice ? (
// //                       <>
// //                         <span>Status: </span>
// //                         <StatusBadge status={e.invoice.status} />
// //                         <br />
// //                         <span>₹{fmt(e.invoice.total)}</span>
// //                       </>
// //                     ) : null}
// //                   </td>
// //                   <td>
// //                     <div className="flex gap-2">
// //                       <Button onClick={() => onAssign(e)} intent="outline">Assign vendors</Button>
// //                       <Button onClick={() => onGenerateInvoice(e)} intent="primary">Generate invoice</Button>
// //                     </div>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}
// //     </Card>
// //   );
// // }


// // function VendorsPanel({ vendors }) {
// //   return (
// //     <Card>
// //       <SectionTitle title="Vendors" subtitle="All registered vendors and services" />
// //       {vendors.length === 0 ? (
// //         <Empty text="No vendors registered yet." />
// //       ) : (
// //         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
// //           {vendors.map(v => (
// //             <div key={v.id} className="border rounded-lg bg-white p-4">
// //               <div className="font-medium">{v.companyName || v.fullName || v.username}</div>
// //               <div className="text-xs text-gray-500">{v.email}</div>
// //               <div className="mt-3">
// //                 <div className="text-xs text-gray-500 mb-1">Services</div>
// //                 <div className="flex flex-wrap gap-1">
// //                   {(v.services || []).map(s => <Badge key={s}>{s}</Badge>)}
// //                 </div>
// //               </div>
// //               <div className="mt-3 text-sm">
// //                 Experience: {v.experienceYears ?? 0} yrs
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </Card>
// //   );
// // }


// // function BillingPanel({ invoices }) {
// //   return (
// //     <Card>
// //       <SectionTitle title="Billing & Invoices" subtitle="View and download invoices" />
// //       {invoices.length === 0 ? (
// //         <Empty text="No invoices yet." />
// //       ) : (
// //         <div className="overflow-x-auto">
// //           <table className="min-w-full text-sm">
// //             <thead className="bg-gray-100 text-left">
// //               <tr>
// //                 <th>Invoice #</th>
// //                 <th>Event #</th>
// //                 <th>Customer</th>
// //                 <th>Total</th>
// //                 <th>Status</th>
// //                 <th>PDF</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {invoices.map(inv => (
// //                 <tr key={inv.id} className="border-b">
// //                   <td>#{inv.id}</td>
// //                   <td>#{inv.eventId}</td>
// //                   <td>{inv.customerName}</td>
// //                   <td>₹ {fmt(inv.total)}</td>
// //                   <td><StatusBadge status={inv.status} /></td>
// //                   <td>
// //                     {inv.pdfUrl ? (
// //                       <a className="text-blue-600 underline" href={inv.pdfUrl} target="_blank" rel="noreferrer">
// //                         Download
// //                       </a>
// //                     ) : <span className="text-gray-400">—</span>}
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}
// //     </Card>
// //   );
// // }


// // function ProfilePanel({ profile, reload }) {
// //   const [form, setForm] = useState(() => ({
// //     fullName: profile?.fullName || "",
// //     email: profile?.email || "",
// //     phone: profile?.phone || "",
// //   }));
// //   useEffect(() => {
// //     setForm({
// //       fullName: profile?.fullName || "",
// //       email: profile?.email || "",
// //       phone: profile?.phone || "",
// //     });
// //   }, [profile]);
// //   const onSave = async () => {
// //     try {
// //       await api.put("/users/me", form);
// //       toast.success("Profile updated");
// //       await reload();
// //     } catch {
// //       toast.error("Failed to update profile");
// //     }
// //   };
// //   return (
// //     <Card>
// //       <SectionTitle title="Profile" subtitle="View and update your details" />
// //       <div className="grid md:grid-cols-2 gap-4">
// //         <div>
// //           <Label>Full Name</Label>
// //           <input className="input" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} />
// //         </div>
// //         <div>
// //           <Label>Email</Label>
// //           <input className="input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
// //         </div>
// //         <div>
// //           <Label>Phone</Label>
// //           <input className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
// //         </div>
// //       </div>
// //       <div className="mt-4">
// //         <Button intent="primary" onClick={onSave}>Save changes</Button>
// //       </div>
// //     </Card>
// //   );
// // }


// // function AssignVendorModal({ eventItem, vendors, onClose, onAssigned }) {
// //   // Use servicesNeeded from the event; fallback to [] if not present
// //   const services = eventItem?.servicesNeeded || [];
// //   // mapping of service name => vendorId
// //   const [assignments, setAssignments] = useState(
// //     () => services.reduce((map, s) => ({ ...map, [s]: "" }), {})
// //   );

// //   const getFilteredVendors = (service) =>
// //     vendors.filter((v) => (v.servicesProvided || v.services || []).includes(service));

// //   const handleVendorChange = (service, vendorId) => {
// //     setAssignments((prev) => ({ ...prev, [service]: vendorId }));
// //   };

// //   const handleAssign = async () => {
// //     const toAssign = Object.entries(assignments)
// //       .filter(([service, vendorId]) => vendorId)
// //       .map(([service, vendorId]) => ({
// //         eventId: eventItem.id,
// //         service,
// //         vendorId: Number(vendorId),
// //       }));

// //     if (toAssign.length === 0) {
// //       toast.warn("Please assign at least one vendor.");
// //       return;
// //     }

// //     try {
// //       for (const assignment of toAssign) {
// //         await api.post("/admin/assignments", assignment);
// //       }
// //       toast.success("Vendor(s) assigned successfully");
// //       await onAssigned();
// //       onClose();
// //     } catch {
// //       toast.error("Assignment failed");
// //     }
// //   };

// //   if (services.length === 0) {
// //     return (
// //       <Modal onClose={onClose} title={`Assign vendor · Event #${eventItem?.id}`}>
// //         <div className="text-sm text-gray-500 py-8 text-center">
// //           No services to assign for this event.
// //         </div>
// //         <div className="flex justify-end gap-2 mt-2">
// //           <Button intent="ghost" onClick={onClose}>Close</Button>
// //         </div>
// //       </Modal>
// //     );
// //   }

// //   return (
// //     <Modal onClose={onClose} title={`Assign vendor · Event #${eventItem?.id}`}>
// //       <div className="grid gap-3">
// //         {services.map((service) => (
// //           <div key={service}>
// //             <Label>{service}</Label>
// //             <select
// //               className="input"
// //               value={assignments[service] || ""}
// //               onChange={(e) => handleVendorChange(service, e.target.value)}
// //             >
// //               <option value="">Select a vendor</option>
// //               {getFilteredVendors(service).map((v) => (
// //                 <option key={v.id} value={v.id}>
// //                   {(v.companyName || v.fullName || v.username)} — {(v.servicesProvided || v.services || []).join(", ")}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>
// //         ))}
// //         <div className="flex justify-end gap-2 mt-2">
// //           <Button intent="ghost" onClick={onClose}>Cancel</Button>
// //           <Button intent="primary" onClick={handleAssign}>Assign Vendors</Button>
// //         </div>
// //       </div>
// //     </Modal>
// //   );
// // }


// // function InvoiceModal({ eventItem, onClose, onGenerated }) {
// //   const [note, setNote] = useState("");
// //   const [generating, setGenerating] = useState(false);

// //   const submit = async () => {
// //     setGenerating(true);
// //     try {
// //       await api.post(`/admin/events/${eventItem.id}/invoice`, { note });
// //       toast.success("Invoice generated");
// //       await onGenerated();
// //     } catch {
// //       toast.error("Failed to generate invoice");
// //     } finally {
// //       setGenerating(false);
// //     }
// //   };

// //   return (
// //     <Modal onClose={onClose} title={`Generate invoice · Event #${eventItem?.id}`}>
// //       <div className="grid gap-3">
// //         <div>
// //           <Label>Internal note (optional)</Label>
// //           <textarea className="input min-h-[100px]" value={note} onChange={e => setNote(e.target.value)} />
// //         </div>
// //         <div className="flex justify-end gap-2">
// //           <Button intent="ghost" onClick={onClose}>Cancel</Button>
// //           <Button intent="primary" disabled={generating} onClick={submit}>
// //             {generating ? "Generating…" : "Generate"}
// //           </Button>
// //         </div>
// //       </div>
// //     </Modal>
// //   );
// // }


// // // ---------- UI Atoms ----------

// // function Card({ children }) {
// //   return <div className="bg-white border rounded-lg p-4">{children}</div>;
// // }
// // function SectionTitle({ title, subtitle }) {
// //   return (
// //     <div className="mb-4">
// //       <div className="text-lg font-semibold">{title}</div>
// //       {subtitle && <div className="text-sm text-gray-500">{subtitle}</div>}
// //     </div>
// //   );
// // }
// // function Badge({ children }) {
// //   return (
// //     <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs bg-gray-50">
// //       {children}
// //     </span>
// //   );
// // }
// // function StatusBadge({ status }) {
// //   const map = {
// //     PENDING: "bg-yellow-50 border-yellow-300 text-yellow-700",
// //     APPROVED: "bg-blue-50 border-blue-300 text-blue-700",
// //     COMPLETED: "bg-green-50 border-green-300 text-green-700",
// //     REJECTED: "bg-red-50 border-red-300 text-red-700",
// //     PAID: "bg-emerald-50 border-emerald-300 text-emerald-700",
// //     UNPAID: "bg-gray-50 border-gray-300 text-gray-700",
// //   };

// //   const cls = map[status] || "bg-gray-50 border-gray-300 text-gray-700";

// //   return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${cls}`}>{status}</span>;
// // }
// // function Label({ children }) {
// //   return <div className="text-sm mb-1">{children}</div>;
// // }
// // function Button({ children, intent = "default", ...props }) {
// //   const base = "px-3 py-2 rounded text-sm border";
// //   const cls = {
// //     default: `${base} bg-white hover:bg-gray-50`,
// //     primary: `${base} bg-gray-900 text-white hover:bg-black border-gray-900`,
// //     outline: `${base} bg-white hover:bg-gray-50`,
// //     ghost: `${base} bg-white text-gray-600 hover:bg-gray-50`,
// //   }[intent];
// //   return (
// //     <button className={cls} {...props}>
// //       {children}
// //     </button>
// //   );
// // }
// // function Empty({ text }) {
// //   return <div className="text-sm text-gray-500 py-8 text-center">{text}</div>;
// // }
// // function Modal({ title, onClose, children }) {
// //   return (
// //     <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
// //       <div className="absolute inset-0 bg-black/30" onClick={onClose} />
// //       <div className="relative bg-white w-full md:max-w-lg rounded-t-lg md:rounded-lg border p-4">
// //         <div className="flex items-center justify-between border-b pb-3">
// //           <div className="font-medium">{title}</div>
// //           <button className="text-sm text-gray-500" onClick={onClose}>
// //             ✕
// //           </button>
// //         </div>
// //         <div className="pt-3">{children}</div>
// //       </div>
// //     </div>
// //   );
// // }

// // // ---------- utils ----------
// // function fmt(n) {
// //   if (n == null) return "0";
// //   return Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
// // }
// // function formatDate(d) {
// //   if (!d) return "—";
// //   try {
// //     return new Date(d).toLocaleDateString();
// //   } catch {
// //     return d;
// //   }
// // }


// import { useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import api from "../../api/axiosClient";
// import { useAuth } from "../../context/AuthContext";
// import { FaFilePdf } from "react-icons/fa"; // PDF icon import

// // ---------- Tabs ----------
// const TABS = ["Requests", "Events", "Vendors", "Billing", "Profile"];

// // ---------- Main Dashboard ----------
// export default function AdminDashboard() {
//   const { user } = useAuth();
//   const [tab, setTab] = useState(TABS[0]);
//   const [loading, setLoading] = useState(false);
//   const [requests, setRequests] = useState([]);
//   const [events, setEvents] = useState([]);
//   const [vendors, setVendors] = useState([]);
//   const [invoices, setInvoices] = useState([]);
//   const [profile, setProfile] = useState(null);
//   const [assignModal, setAssignModal] = useState({ open: false, event: null });
//   const [invoiceModal, setInvoiceModal] = useState({ open: false, event: null });

//   const refreshRequests = async () => {
//     try {
//       const { data } = await api.get("/admin/events", { params: { status: "pending" } });
//       setRequests(data || []);
//     } catch {
//       toast.error("Failed to load pending requests");
//     }
//   };

//   const refreshEvents = async () => {
//     try {
//       const { data } = await api.get("/admin/events");
//       setEvents(data || []);
//     } catch {
//       toast.error("Failed to load events");
//     }
//   };

//   const refreshVendors = async () => {
//     try {
//       const { data } = await api.get("/admin/vendors");
//       setVendors(data || []);
//     } catch {
//       toast.error("Failed to load vendors");
//     }
//   };

//   const refreshInvoices = async () => {
//     try {
//       const { data } = await api.get("/admin/invoices");
//       setInvoices(data || []);
//     } catch {
//       toast.error("Failed to load invoices");
//     }
//   };

//   const loadProfile = async () => {
//     try {
//       const { data } = await api.get("/users/me");
//       setProfile(data);
//     } catch {
//       toast.error("Failed to load profile");
//     }
//   };

//   useEffect(() => {
//     let mounted = true;
//     (async () => {
//       setLoading(true);
//       await Promise.allSettled([
//         refreshRequests(),
//         refreshEvents(),
//         refreshVendors(),
//         refreshInvoices(),
//         loadProfile(),
//       ]);
//       if (mounted) setLoading(false);
//     })();
//     return () => {
//       mounted = false;
//     };
//   }, []);

//   const approveEvent = async (id) => {
//     try {
//       await api.patch(`/admin/events/${id}/approve`);
//       toast.success("Event approved");
//       await Promise.all([refreshRequests(), refreshEvents()]);
//     } catch {
//       toast.error("Failed to approve");
//     }
//   };

//   const rejectEvent = async (id) => {
//     try {
//       await api.patch(`/admin/events/${id}/reject`);
//       toast.info("Event rejected");
//       await Promise.all([refreshRequests(), refreshEvents()]);
//     } catch {
//       toast.error("Failed to reject");
//     }
//   };

//   const openAssign = (evt) => setAssignModal({ open: true, event: evt });
//   const closeAssign = () => setAssignModal({ open: false, event: null });

//   const openInvoice = (evt) => setInvoiceModal({ open: true, event: evt });
//   const closeInvoice = () => setInvoiceModal({ open: false, event: null });

//   const header = (
//     <div className="bg-white border-b">
//       <div className="container-px py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//         <div>
//           <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
//           <p className="text-sm text-gray-500">Welcome back, {user?.fullName || user?.username}</p>
//         </div>
//         <div className="flex flex-wrap gap-2">
//           {TABS.map((t) => (
//             <button
//               key={t}
//               onClick={() => setTab(t)}
//               className={`px-3 py-2 rounded border text-sm ${
//                 tab === t ? "bg-gray-900 text-white" : "bg-white hover:bg-gray-100"
//               }`}
//             >
//               {t}
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-[70vh]">
//       {header}
//       <div className="container-px py-6">
//         {loading && <div className="text-sm text-gray-500">Loading…</div>}

//         {tab === "Requests" && (
//           <RequestsPanel
//             items={requests}
//             onApprove={approveEvent}
//             onReject={rejectEvent}
//             onAssign={openAssign}
//           />
//         )}

//         {tab === "Events" && (
//           <EventsPanel
//             items={events}
//             onAssign={openAssign}
//             onGenerateInvoice={openInvoice}
//           />
//         )}

//         {tab === "Vendors" && <VendorsPanel vendors={vendors} />}

//         {tab === "Billing" && <BillingPanel invoices={invoices} />}

//         {tab === "Profile" && <ProfilePanel profile={profile} reload={loadProfile} />}
//       </div>

//       {assignModal.open && (
//         <AssignVendorModal
//           eventItem={assignModal.event}
//           vendors={vendors}
//           onClose={closeAssign}
//           onAssigned={async () => {
//             closeAssign();
//             await Promise.all([refreshEvents(), refreshRequests()]);
//           }}
//         />
//       )}

//       {invoiceModal.open && (
//         <InvoiceModal
//           eventItem={invoiceModal.event}
//           onClose={closeInvoice}
//           onGenerated={async () => {
//             closeInvoice();
//             await refreshInvoices();
//             await refreshEvents();
//           }}
//         />
//       )}
//     </div>
//   );
// }

// // ---------- Panels ----------

// function RequestsPanel({ items, onApprove, onReject, onAssign }) {
//   return (
//     <Card>
//       <SectionTitle title="Pending Event Requests" subtitle="Approve, reject or assign vendors to services" />
//       {items.length === 0 ? (
//         <Empty text="No pending requests." />
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full text-sm">
//             <thead className="bg-gray-100 text-left">
//               <tr>
//                 <th>Request #</th>
//                 <th>Name</th>
//                 <th>Username</th>
//                 <th>Email</th>
//                 <th>Phone</th>
//                 <th>Address</th>
//                 <th>Event Type</th>
//                 <th>Date</th>
//                 <th>Budget</th>
//                 <th>Services</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {items.map((r) => (
//                 <tr key={r.id} className="border-b">
//                   <td>#{r.id}</td>
//                   <td>{r.customerFullName}</td>
//                   <td>{r.customerUsername}</td>
//                   <td>{r.customerEmail}</td>
//                   <td>{r.customerPhone}</td>
//                   <td>{r.customerAddress}</td>
//                   <td>{r.eventType}</td>
//                   <td>{formatDate(r.eventDate)}</td>
//                   <td>₹ {fmt(r.budget)}</td>
//                   <td>
//                     <div className="flex flex-wrap gap-1">
//                       {(r.servicesNeeded || []).map((s) => (
//                         <Badge key={s}>{s}</Badge>
//                       ))}
//                     </div>
//                   </td>
//                   <td>
//                     <div className="flex gap-2">
//                       <Button onClick={() => onApprove(r.id)} intent="primary">
//                         Approve
//                       </Button>
//                       <Button onClick={() => onReject(r.id)} intent="ghost">
//                         Reject
//                       </Button>
//                       <Button onClick={() => onAssign(r)} intent="outline">
//                         Assign vendors
//                       </Button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </Card>
//   );
// }

// function EventsPanel({ items, onAssign, onGenerateInvoice }) {
//   return (
//     <Card>
//       <SectionTitle title="All Events" subtitle="Track status, vendor assignment, and invoices" />
//       {items.length === 0 ? (
//         <Empty text="No events yet." />
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full text-sm">
//             <thead className="bg-gray-100 text-left">
//               <tr>
//                 <th>Event #</th>
//                 <th>Name</th>
//                 <th>Username</th>
//                 <th>Email</th>
//                 <th>Phone</th>
//                 <th>Address</th>
//                 <th>Type</th>
//                 <th>Date</th>
//                 <th>Status</th>
//                 <th>Budget</th>
//                 <th>Services</th>
//                 <th>Vendors</th>
//                 <th>Invoice</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {items.map((e) => (
//                 <tr key={e.id} className="border-b">
//                   <td>#{e.id}</td>
//                   <td>{e.customerFullName}</td>
//                   <td>{e.customerUsername}</td>
//                   <td>{e.customerEmail}</td>
//                   <td>{e.customerPhone}</td>
//                   <td>{e.customerAddress}</td>
//                   <td>{e.eventType}</td>
//                   <td>{formatDate(e.eventDate)}</td>
//                   <td>
//                     <StatusBadge status={e.status} />
//                   </td>
//                   <td>₹ {fmt(e.budget)}</td>
//                   <td>
//                     <div className="flex flex-wrap gap-1">
//                       {(e.servicesNeeded || []).map((s) => (
//                         <Badge key={s}>{s}</Badge>
//                       ))}
//                     </div>
//                   </td>
//                   <td>
//                     <div className="flex flex-wrap gap-1">
//                       {(e.assignedVendors || []).map((av) => (
//                         <Badge key={`${av.vendorId}-${av.service}`}>
//                           {av.service}: {av.vendorName}
//                         </Badge>
//                       ))}
//                     </div>
//                   </td>
//                   <td>
//                     {e.invoice?.pdfUrl ? (
//                       <a
//                         href={e.invoice.pdfUrl}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="flex items-center gap-1 text-blue-600 underline"
//                         title="Download Invoice PDF"
//                       >
//                         <FaFilePdf /> Download PDF
//                       </a>
//                     ) : (
//                       <span className="text-gray-400">—</span>
//                     )}
//                     <br />
//                     {e.invoice && (
//                       <>
//                         <span>Status: </span>
//                         <StatusBadge status={e.invoice.status} />
//                         <br />
//                         <span>₹{fmt(e.invoice.total)}</span>
//                       </>
//                     )}
//                   </td>
//                   <td>
//                     <div className="flex gap-2">
//                       <Button onClick={() => onAssign(e)} intent="outline">
//                         Assign vendors
//                       </Button>
//                       <Button onClick={() => onGenerateInvoice(e)} intent="primary">
//                         Generate invoice
//                       </Button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </Card>
//   );
// }

// function VendorsPanel({ vendors }) {
//   return (
//     <Card>
//       <SectionTitle title="Vendors" subtitle="All registered vendors and services" />
//       {vendors.length === 0 ? (
//         <Empty text="No vendors registered yet." />
//       ) : (
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {vendors.map((v) => (
//             <div key={v.id} className="border rounded-lg bg-white p-4">
//               <div className="font-medium">{v.companyName || v.fullName || v.username}</div>
//               <div className="text-xs text-gray-500">{v.email}</div>
//               <div className="mt-3">
//                 <div className="text-xs text-gray-500 mb-1">Services</div>
//                 <div className="flex flex-wrap gap-1">{(v.services || []).map((s) => <Badge key={s}>{s}</Badge>)}</div>
//               </div>
//               <div className="mt-3 text-sm">Experience: {v.experienceYears ?? 0} yrs</div>
//             </div>
//           ))}
//         </div>
//       )}
//     </Card>
//   );
// }

// function BillingPanel({ invoices }) {
//   return (
//     <Card>
//       <SectionTitle title="Billing & Invoices" subtitle="View and download invoices" />
//       {invoices.length === 0 ? (
//         <Empty text="No invoices yet." />
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full text-sm">
//             <thead className="bg-gray-100 text-left">
//               <tr>
//                 <th>Invoice #</th>
//                 <th>Event #</th>
//                 <th>Customer</th>
//                 <th>Total</th>
//                 <th>Status</th>
//                 <th>PDF</th>
//               </tr>
//             </thead>
//             <tbody>
//               {invoices.map((inv) => (
//                 <tr key={inv.id} className="border-b">
//                   <td>#{inv.id}</td>
//                   <td>#{inv.eventId}</td>
//                   <td>{inv.customerName}</td>
//                   <td>₹ {fmt(inv.total)}</td>
//                   <td><StatusBadge status={inv.status} /></td>
//                   <td>
//                     {inv.pdfUrl ? (
//                       <a
//                         href={inv.pdfUrl}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="flex items-center gap-1 text-blue-600 underline"
//                         title="Download Invoice PDF"
//                       >
//                         <FaFilePdf /> Download
//                       </a>
//                     ) : (
//                       <span className="text-gray-400">—</span>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </Card>
//   );
// }

// function ProfilePanel({ profile, reload }) {
//   const [form, setForm] = useState(() => ({
//     fullName: profile?.fullName || "",
//     email: profile?.email || "",
//     phone: profile?.phone || "",
//   }));
//   useEffect(() => {
//     setForm({
//       fullName: profile?.fullName || "",
//       email: profile?.email || "",
//       phone: profile?.phone || "",
//     });
//   }, [profile]);

//   const onSave = async () => {
//     try {
//       await api.put("/users/me", form);
//       toast.success("Profile updated");
//       await reload();
//     } catch {
//       toast.error("Failed to update profile");
//     }
//   };

//   return (
//     <Card>
//       <SectionTitle title="Profile" subtitle="View and update your details" />
//       <div className="grid md:grid-cols-2 gap-4">
//         <div>
//           <Label>Full Name</Label>
//           <input className="input" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
//         </div>
//         <div>
//           <Label>Email</Label>
//           <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
//         </div>
//         <div>
//           <Label>Phone</Label>
//           <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
//         </div>
//       </div>
//       <div className="mt-4">
//         <Button intent="primary" onClick={onSave}>Save changes</Button>
//       </div>
//     </Card>
//   );
// }

// function AssignVendorModal({ eventItem, vendors, onClose, onAssigned }) {
//   const services = eventItem?.servicesNeeded || [];
//   const [assignments, setAssignments] = useState(() =>
//     services.reduce((map, s) => ({ ...map, [s]: "" }), {})
//   );

//   const getFilteredVendors = (service) =>
//     vendors.filter((v) => (v.servicesProvided || v.services || []).includes(service));

//   const handleVendorChange = (service, vendorId) => {
//     setAssignments((prev) => ({ ...prev, [service]: vendorId }));
//   };

//   const handleAssign = async () => {
//     const toAssign = Object.entries(assignments)
//       .filter(([service, vendorId]) => vendorId)
//       .map(([service, vendorId]) => ({
//         eventId: eventItem.id,
//         service,
//         vendorId: Number(vendorId),
//       }));

//     if (toAssign.length === 0) {
//       toast.warn("Please assign at least one vendor.");
//       return;
//     }

//     try {
//       for (const assignment of toAssign) {
//         await api.post("/admin/assignments", assignment);
//       }
//       toast.success("Vendor(s) assigned successfully");
//       await onAssigned();
//       onClose();
//     } catch {
//       toast.error("Assignment failed");
//     }
//   };

//   if (services.length === 0) {
//     return (
//       <Modal onClose={onClose} title={`Assign vendor · Event #${eventItem?.id}`}>
//         <div className="text-sm text-gray-500 py-8 text-center">
//           No services to assign for this event.
//         </div>
//         <div className="flex justify-end gap-2 mt-2">
//           <Button intent="ghost" onClick={onClose}>Close</Button>
//         </div>
//       </Modal>
//     );
//   }

//   return (
//     <Modal onClose={onClose} title={`Assign vendor · Event #${eventItem?.id}`}>
//       <div className="grid gap-3">
//         {services.map((service) => (
//           <div key={service}>
//             <Label>{service}</Label>
//             <select
//               className="input"
//               value={assignments[service] || ""}
//               onChange={(e) => handleVendorChange(service, e.target.value)}
//             >
//               <option value="">Select a vendor</option>
//               {getFilteredVendors(service).map((v) => (
//                 <option key={v.id} value={v.id}>
//                   {(v.companyName || v.fullName || v.username)} — {(v.servicesProvided || v.services || []).join(", ")}
//                 </option>
//               ))}
//             </select>
//           </div>
//         ))}
//         <div className="flex justify-end gap-2 mt-2">
//           <Button intent="ghost" onClick={onClose}>Cancel</Button>
//           <Button intent="primary" onClick={handleAssign}>Assign Vendors</Button>
//         </div>
//       </div>
//     </Modal>
//   );
// }

// function InvoiceModal({ eventItem, onClose, onGenerated }) {
//   const [note, setNote] = useState("");
//   const [generating, setGenerating] = useState(false);

//   const submit = async () => {
//     setGenerating(true);
//     try {
//       await api.post(`/admin/events/${eventItem.id}/invoice`, { note });
//       toast.success("Invoice generated");
//       await onGenerated();
//     } catch {
//       toast.error("Failed to generate invoice");
//     } finally {
//       setGenerating(false);
//     }
//   };

//   return (
//     <Modal onClose={onClose} title={`Generate invoice · Event #${eventItem?.id}`}>
//       <div className="grid gap-3">
//         <div>
//           <Label>Internal note (optional)</Label>
//           <textarea className="input min-h-[100px]" value={note} onChange={(e) => setNote(e.target.value)} />
//         </div>
//         <div className="flex justify-end gap-2">
//           <Button intent="ghost" onClick={onClose}>Cancel</Button>
//           <Button intent="primary" disabled={generating} onClick={submit}>
//             {generating ? "Generating…" : "Generate"}
//           </Button>
//         </div>
//       </div>
//     </Modal>
//   );
// }

// // ---------- UI Atoms ----------

// function Card({ children }) {
//   return <div className="bg-white border rounded-lg p-4">{children}</div>;
// }
// function SectionTitle({ title, subtitle }) {
//   return (
//     <div className="mb-4">
//       <div className="text-lg font-semibold">{title}</div>
//       {subtitle && <div className="text-sm text-gray-500">{subtitle}</div>}
//     </div>
//   );
// }
// function Badge({ children }) {
//   return (
//     <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs bg-gray-50">
//       {children}
//     </span>
//   );
// }
// function StatusBadge({ status }) {
//   const map = {
//     PENDING: "bg-yellow-50 border-yellow-300 text-yellow-700",
//     APPROVED: "bg-blue-50 border-blue-300 text-blue-700",
//     COMPLETED: "bg-green-50 border-green-300 text-green-700",
//     REJECTED: "bg-red-50 border-red-300 text-red-700",
//     PAID: "bg-emerald-50 border-emerald-300 text-emerald-700",
//     UNPAID: "bg-gray-50 border-gray-300 text-gray-700",
//   };
//   const cls = map[status] || "bg-gray-50 border-gray-300 text-gray-700";
//   return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${cls}`}>{status}</span>;
// }
// function Label({ children }) {
//   return <div className="text-sm mb-1">{children}</div>;
// }
// function Button({ children, intent = "default", ...props }) {
//   const base = "px-3 py-2 rounded text-sm border";
//   const cls = {
//     default: `${base} bg-white hover:bg-gray-50`,
//     primary: `${base} bg-gray-900 text-white hover:bg-black border-gray-900`,
//     outline: `${base} bg-white hover:bg-gray-50`,
//     ghost: `${base} bg-white text-gray-600 hover:bg-gray-50`,
//   }[intent];
//   return (
//     <button className={cls} {...props}>
//       {children}
//     </button>
//   );
// }
// function Empty({ text }) {
//   return (
//     <div className="text-sm text-gray-500 py-8 text-center">{text}</div>
//   );
// }
// function Modal({ title, onClose, children }) {
//   return (
//     <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
//       <div className="absolute inset-0 bg-black/30" onClick={onClose} />
//       <div className="relative bg-white w-full md:max-w-lg rounded-t-lg md:rounded-lg border p-4">
//         <div className="flex items-center justify-between border-b pb-3">
//           <div className="font-medium">{title}</div>
//           <button className="text-sm text-gray-500" onClick={onClose}>
//             ✕
//           </button>
//         </div>
//         <div className="pt-3">{children}</div>
//       </div>
//     </div>
//   );
// }

// // ---------- Utils ----------

// function fmt(n) {
//   if (n == null) return "0";
//   return Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
// }
// function formatDate(d) {
//   if (!d) return "—";
//   try {
//     return new Date(d).toLocaleDateString();
//   } catch {
//     return d;
//   }
// }


import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../api/axiosClient";
import { useAuth } from "../../context/AuthContext";
import { FaFilePdf } from "react-icons/fa"; // PDF icon import

// ---------- Tabs ----------
const TABS = ["Requests", "Events", "Vendors", "Billing", "Profile"];

// ---------- Main Dashboard ----------
export default function AdminDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState(TABS[0]);
  const [loading, setLoading] = useState(false);
  const [requests, setRequests] = useState([]);
  const [events, setEvents] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [profile, setProfile] = useState(null);
  const [assignModal, setAssignModal] = useState({ open: false, event: null });
  const [invoiceModal, setInvoiceModal] = useState({ open: false, event: null });

  const refreshRequests = async () => {
    try {
      const { data } = await api.get("/admin/events", { params: { status: "pending" } });
      setRequests(data || []);
    } catch {
      toast.error("Failed to load pending requests");
    }
  };

  const refreshEvents = async () => {
    try {
      const { data } = await api.get("/admin/events");
      setEvents(data || []);
    } catch {
      toast.error("Failed to load events");
    }
  };

  const refreshVendors = async () => {
    try {
      const { data } = await api.get("/admin/vendors");
      setVendors(data || []);
    } catch {
      toast.error("Failed to load vendors");
    }
  };

  const refreshInvoices = async () => {
    try {
      const { data } = await api.get("/admin/invoices");
      setInvoices(data || []);
    } catch {
      toast.error("Failed to load invoices");
    }
  };

  const loadProfile = async () => {
    try {
      const { data } = await api.get("/users/me");
      setProfile(data);
    } catch {
      toast.error("Failed to load profile");
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      await Promise.allSettled([
        refreshRequests(),
        refreshEvents(),
        refreshVendors(),
        refreshInvoices(),
        loadProfile(),
      ]);
      if (mounted) setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const approveEvent = async (id) => {
    try {
      await api.patch(`/admin/events/${id}/approve`);
      toast.success("Event approved");
      await Promise.all([refreshRequests(), refreshEvents()]);
    } catch {
      toast.error("Failed to approve");
    }
  };

  const rejectEvent = async (id) => {
    try {
      await api.patch(`/admin/events/${id}/reject`);
      toast.info("Event rejected");
      await Promise.all([refreshRequests(), refreshEvents()]);
    } catch {
      toast.error("Failed to reject");
    }
  };

  const openAssign = (evt) => setAssignModal({ open: true, event: evt });
  const closeAssign = () => setAssignModal({ open: false, event: null });

  const openInvoice = (evt) => setInvoiceModal({ open: true, event: evt });
  const closeInvoice = () => setInvoiceModal({ open: false, event: null });

  const header = (
    <div className="bg-white border-b">
      <div className="container-px py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
          <p className="text-sm text-gray-500">Welcome back, {user?.fullName || user?.username}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-3 py-2 rounded border text-sm ${
                tab === t ? "bg-gray-900 text-white" : "bg-white hover:bg-gray-100"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-[70vh]">
      {header}
      <div className="container-px py-6">
        {loading && <div className="text-sm text-gray-500">Loading…</div>}

        {tab === "Requests" && (
          <RequestsPanel
            items={requests}
            onApprove={approveEvent}
            onReject={rejectEvent}
            onAssign={openAssign}
          />
        )}

        {tab === "Events" && (
          <EventsPanel
            items={events}
            onAssign={openAssign}
            onGenerateInvoice={openInvoice}
          />
        )}

        {tab === "Vendors" && <VendorsPanel vendors={vendors} />}

        {tab === "Billing" && <BillingPanel invoices={invoices} />}

        {tab === "Profile" && <ProfilePanel profile={profile} reload={loadProfile} />}
      </div>

      {assignModal.open && (
        <AssignVendorModal
          eventItem={assignModal.event}
          vendors={vendors}
          onClose={closeAssign}
          onAssigned={async () => {
            closeAssign();
            await Promise.all([refreshEvents(), refreshRequests()]);
          }}
        />
      )}

      {invoiceModal.open && (
        <InvoiceModal
          eventItem={invoiceModal.event}
          onClose={closeInvoice}
          onGenerated={async () => {
            closeInvoice();
            await refreshInvoices();
            await refreshEvents();
          }}
        />
      )}
    </div>
  );
}

// ---------- Panels ----------

function RequestsPanel({ items, onApprove, onReject, onAssign }) {
  return (
    <Card>
      <SectionTitle title="Pending Event Requests" subtitle="Approve, reject or assign vendors to services" />
      {items.length === 0 ? (
        <Empty text="No pending requests." />
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th>Request #</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Event Type</th>
                <th>Date</th>
                <th>Budget</th>
                <th>Services</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((r) => (
                <tr key={r.id} className="border-b">
                  <td>#{r.id}</td>
                  <td>{r.customerFullName}</td>
                  <td>{r.customerUsername}</td>
                  <td>{r.customerEmail}</td>
                  <td>{r.customerPhone}</td>
                  <td>{r.customerAddress}</td>
                  <td>{r.eventType}</td>
                  <td>{formatDate(r.eventDate)}</td>
                  <td>₹ {fmt(r.budget)}</td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      {(r.servicesNeeded || []).map((s) => (
                        <Badge key={s}>{s}</Badge>
                      ))}
                    </div>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <Button onClick={() => onApprove(r.id)} intent="primary">
                        Approve
                      </Button>
                      <Button onClick={() => onReject(r.id)} intent="ghost">
                        Reject
                      </Button>
                      <Button onClick={() => onAssign(r)} intent="outline">
                        Assign vendors
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

function EventsPanel({ items, onAssign, onGenerateInvoice }) {
  return (
    <Card>
      <SectionTitle title="All Events" subtitle="Track status, vendor assignment, and invoices" />
      {items.length === 0 ? (
        <Empty text="No events yet." />
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th>Event #</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Type</th>
                <th>Date</th>
                <th>Status</th>
                <th>Budget</th>
                <th>Services</th>
                <th>Vendors</th>
                <th>Invoice</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((e) => (
                <tr key={e.id} className="border-b">
                  <td>#{e.id}</td>
                  <td>{e.customerFullName}</td>
                  <td>{e.customerUsername}</td>
                  <td>{e.customerEmail}</td>
                  <td>{e.customerPhone}</td>
                  <td>{e.customerAddress}</td>
                  <td>{e.eventType}</td>
                  <td>{formatDate(e.eventDate)}</td>
                  <td>
                    <StatusBadge status={e.status} />
                  </td>
                  <td>₹ {fmt(e.budget)}</td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      {(e.servicesNeeded || []).map((s) => (
                        <Badge key={s}>{s}</Badge>
                      ))}
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      {(e.assignedVendors || []).map((av) => (
                        <Badge key={`${av.vendorId}-${av.service}`}>
                          {av.service}: {av.vendorName}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td>
                    {e.invoice?.pdfUrl ? (
                      <a
                        href={e.invoice.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-blue-600 underline"
                        title="Download Invoice PDF"
                      >
                        <FaFilePdf /> Download PDF
                      </a>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                    <br />
                    {e.invoice && (
                      <>
                        <span>Status: </span>
                        <StatusBadge status={e.invoice.status} />
                        <br />
                        <span>₹{fmt(e.invoice.total)}</span>
                      </>
                    )}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <Button onClick={() => onAssign(e)} intent="outline">
                        Assign vendors
                      </Button>
                      <Button onClick={() => onGenerateInvoice(e)} intent="primary">
                        Generate invoice
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

function VendorsPanel({ vendors }) {
  return (
    <Card>
      <SectionTitle title="Vendors" subtitle="All registered vendors and services" />
      {vendors.length === 0 ? (
        <Empty text="No vendors registered yet." />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vendors.map((v) => (
            <div key={v.id} className="border rounded-lg bg-white p-4">
              <div className="font-medium">{v.companyName || v.fullName || v.username}</div>
              <div className="text-xs text-gray-500">{v.email}</div>
              <div className="mt-3">
                <div className="text-xs text-gray-500 mb-1">Services</div>
                <div className="flex flex-wrap gap-1">{(v.services || []).map((s) => <Badge key={s}>{s}</Badge>)}</div>
              </div>
              <div className="mt-3 text-sm">Experience: {v.experienceYears ?? 0} yrs</div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}



function BillingPanel({ invoices }) {
  return (
    <Card>
      <SectionTitle title="Billing & Invoices" subtitle="View and download invoices" />
      {invoices.length === 0 ? (
        <Empty text="No invoices yet." />
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th>Invoice #</th>
                <th>Event #</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>PDF</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b">
                  <td>#{inv.id}</td>
                  <td>#{inv.eventId}</td>
                  <td>{inv.customerName}</td>
                  <td>₹ {fmt(inv.total)}</td>
                  <td><StatusBadge status={inv.status} /></td>
                  <td>
                    {inv.pdfUrl ? (
                      <a
                        href={`/api/admin/invoices/${inv.id}/download`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-blue-600 underline"
                        title="Download Invoice PDF"
                      >
                        <FaFilePdf /> Download
                      </a>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

function ProfilePanel({ profile, reload }) {
  const [form, setForm] = useState(() => ({
    fullName: profile?.fullName || "",
    email: profile?.email || "",
    phone: profile?.phone || "",
  }));
  useEffect(() => {
    setForm({
      fullName: profile?.fullName || "",
      email: profile?.email || "",
      phone: profile?.phone || "",
    });
  }, [profile]);

  const onSave = async () => {
    try {
      await api.put("/users/me", form);
      toast.success("Profile updated");
      await reload();
    } catch {
      toast.error("Failed to update profile");
    }
  };

  return (
    <Card>
      <SectionTitle title="Profile" subtitle="View and update your details" />
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <Label>Full Name</Label>
          <input className="input" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        </div>
        <div>
          <Label>Email</Label>
          <input className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <Label>Phone</Label>
          <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
      </div>
      <div className="mt-4">
        <Button intent="primary" onClick={onSave}>Save changes</Button>
      </div>
    </Card>
  );
}

function AssignVendorModal({ eventItem, vendors, onClose, onAssigned }) {
  const services = eventItem?.servicesNeeded || [];
  const [assignments, setAssignments] = useState(() =>
    services.reduce((map, s) => ({ ...map, [s]: "" }), {})
  );

  const getFilteredVendors = (service) =>
    vendors.filter((v) => (v.servicesProvided || v.services || []).includes(service));

  const handleVendorChange = (service, vendorId) => {
    setAssignments((prev) => ({ ...prev, [service]: vendorId }));
  };

  const handleAssign = async () => {
    const toAssign = Object.entries(assignments)
      .filter(([service, vendorId]) => vendorId)
      .map(([service, vendorId]) => ({
        eventId: eventItem.id,
        service,
        vendorId: Number(vendorId),
      }));

    if (toAssign.length === 0) {
      toast.warn("Please assign at least one vendor.");
      return;
    }

    try {
      for (const assignment of toAssign) {
        await api.post("/admin/assignments", assignment);
      }
      toast.success("Vendor(s) assigned successfully");
      await onAssigned();
      onClose();
    } catch {
      toast.error("Assignment failed");
    }
  };

  if (services.length === 0) {
    return (
      <Modal onClose={onClose} title={`Assign vendor · Event #${eventItem?.id}`}>
        <div className="text-sm text-gray-500 py-8 text-center">
          No services to assign for this event.
        </div>
        <div className="flex justify-end gap-2 mt-2">
          <Button intent="ghost" onClick={onClose}>Close</Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal onClose={onClose} title={`Assign vendor · Event #${eventItem?.id}`}>
      <div className="grid gap-3">
        {services.map((service) => (
          <div key={service}>
            <Label>{service}</Label>
            <select
              className="input"
              value={assignments[service] || ""}
              onChange={(e) => handleVendorChange(service, e.target.value)}
            >
              <option value="">Select a vendor</option>
              {getFilteredVendors(service).map((v) => (
                <option key={v.id} value={v.id}>
                  {(v.companyName || v.fullName || v.username)} — {(v.servicesProvided || v.services || []).join(", ")}
                </option>
              ))}
            </select>
          </div>
        ))}
        <div className="flex justify-end gap-2 mt-2">
          <Button intent="ghost" onClick={onClose}>Cancel</Button>
          <Button intent="primary" onClick={handleAssign}>Assign Vendors</Button>
        </div>
      </div>
    </Modal>
  );
}

function InvoiceModal({ eventItem, onClose, onGenerated }) {
  const [note, setNote] = useState("");
  const [generating, setGenerating] = useState(false);

  const submit = async () => {
    setGenerating(true);
    try {
      await api.post(`/admin/events/${eventItem.id}/invoice`, { note });
      toast.success("Invoice generated");
      await onGenerated();
    } catch {
      toast.error("Failed to generate invoice");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <Modal onClose={onClose} title={`Generate invoice · Event #${eventItem?.id}`}>
      <div className="grid gap-3">
        <div>
          <Label>Internal note (optional)</Label>
          <textarea className="input min-h-[100px]" value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
        <div className="flex justify-end gap-2">
          <Button intent="ghost" onClick={onClose}>Cancel</Button>
          <Button intent="primary" disabled={generating} onClick={submit}>
            {generating ? "Generating…" : "Generate"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

// ---------- UI Atoms ----------

function Card({ children }) {
  return <div className="bg-white border rounded-lg p-4">{children}</div>;
}
function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-4">
      <div className="text-lg font-semibold">{title}</div>
      {subtitle && <div className="text-sm text-gray-500">{subtitle}</div>}
    </div>
  );
}
function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs bg-gray-50">
      {children}
    </span>
  );
}
function StatusBadge({ status }) {
  const map = {
    PENDING: "bg-yellow-50 border-yellow-300 text-yellow-700",
    APPROVED: "bg-blue-50 border-blue-300 text-blue-700",
    COMPLETED: "bg-green-50 border-green-300 text-green-700",
    REJECTED: "bg-red-50 border-red-300 text-red-700",
    PAID: "bg-emerald-50 border-emerald-300 text-emerald-700",
    UNPAID: "bg-gray-50 border-gray-300 text-gray-700",
  };
  const cls = map[status] || "bg-gray-50 border-gray-300 text-gray-700";
  return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${cls}`}>{status}</span>;
}
function Label({ children }) {
  return <div className="text-sm mb-1">{children}</div>;
}
function Button({ children, intent = "default", ...props }) {
  const base = "px-3 py-2 rounded text-sm border";
  const cls = {
    default: `${base} bg-white hover:bg-gray-50`,
    primary: `${base} bg-gray-900 text-white hover:bg-black border-gray-900`,
    outline: `${base} bg-white hover:bg-gray-50`,
    ghost: `${base} bg-white text-gray-600 hover:bg-gray-50`,
  }[intent];
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
function Empty({ text }) {
  return (
    <div className="text-sm text-gray-500 py-8 text-center">{text}</div>
  );
}
function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="relative bg-white w-full md:max-w-lg rounded-t-lg md:rounded-lg border p-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div className="font-medium">{title}</div>
          <button className="text-sm text-gray-500" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="pt-3">{children}</div>
      </div>
    </div>
  );
}

// ---------- Utils ----------

function fmt(n) {
  if (n == null) return "0";
  return Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}
function formatDate(d) {
  if (!d) return "—";
  try {
    return new Date(d).toLocaleDateString();
  } catch {
    return d;
  }
}
