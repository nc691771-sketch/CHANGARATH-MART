import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="min-h-screen bg-[#102A22] text-[#F5F1E8]">
      <header className="border-b border-[#D6A84F]/30 p-5">
        <h1 className="text-2xl font-bold text-[#D6A84F]">
          CHANGARATH MART - Admin Panel
        </h1>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;