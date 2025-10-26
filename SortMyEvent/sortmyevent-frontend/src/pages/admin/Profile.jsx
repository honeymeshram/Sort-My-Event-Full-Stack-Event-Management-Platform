// simple read-only skeleton; wire to /admin/me endpoints later
export default function Profile() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">My Profile</h1>
      <div className="rounded-lg border bg-white p-4">
        <div className="text-sm text-gray-500">Show admin details here…</div>
      </div>
    </div>
  );
}
