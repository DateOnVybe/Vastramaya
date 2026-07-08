import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Trash2, Search, UsersRound, ShieldCheck, BadgeCheck, ChevronLeft, ChevronRight } from "lucide-react";
import avatar from "../assets/avatar.jpg";
import Header from "./Header";
import { deleteUser, fetchAllUsers } from "../store/slices/adminSlice";

const ZARI_PATTERN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='8'>
       <path d='M8 0 L14 4 L8 8 L2 4 Z' fill='none' stroke='#D4AF37' stroke-width='0.75' opacity='0.6'/>
     </svg>`
  );

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

const Users = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [maxPage, setMaxPage] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, id: null, name: "" });

  const dispatch = useDispatch();
  const { users, loading, totalUsers } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchAllUsers(page));
  }, [dispatch, page]);

  useEffect(() => {
    if (totalUsers !== undefined) {
      const newMax = Math.ceil(totalUsers / 10);
      setMaxPage(newMax || 1);
    }
  }, [totalUsers]);

  useEffect(() => {
    if (maxPage && page > maxPage) {
      setPage(maxPage);
    }
  }, [maxPage, page]);

  const confirmDelete = () => {
    dispatch(deleteUser(deleteConfirm.id, page));
    setDeleteConfirm({ open: false, id: null, name: "" });
  };

  const filteredUsers = (users || []).filter((u) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q);
  });

  return (
    <main className="min-h-screen bg-[#F5F1E8] pl-[10px] md:pl-72 w-full">
      <Header />

      <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
        {/* Page title */}
        <div>
          <h1
            className="text-2xl text-[#2A2420]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            All Users
          </h1>
          <p className="text-sm text-[#8C8577] mt-1">
            View and manage everyone with an account on Vastralyam.
          </p>
          <div
            className="h-2 mt-4 mb-6 max-w-[220px]"
            style={{
              backgroundImage: `url("${ZARI_PATTERN}")`,
              backgroundRepeat: "repeat-x",
              backgroundPosition: "left center",
            }}
          />
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A79E8E]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email"
              className="w-full rounded-lg border border-[#E7DFD1] bg-white pl-9 pr-3 py-2.5 text-sm text-[#2A2420]
                placeholder:text-[#A79E8E] outline-none focus:border-[#8B1E3F] focus:ring-2 focus:ring-[#8B1E3F]/15 transition"
            />
          </div>
          <p className="text-xs text-[#8C8577] shrink-0">
            {totalUsers ?? 0} user{totalUsers === 1 ? "" : "s"} total
          </p>
        </div>

        {/* Table card */}
        <div className="bg-white border border-[#EFE8DA] rounded-2xl overflow-hidden shadow-sm">
          {loading ? (
            <div className="p-16 text-center text-sm text-[#8C8577]">Loading users…</div>
          ) : filteredUsers.length === 0 ? (
            <div className="p-16 flex flex-col items-center text-center">
              <UsersRound size={32} className="text-[#D4AF37] mb-3" />
              <p className="text-sm font-medium text-[#2A2420]">No users found</p>
              <p className="text-xs text-[#8C8577] mt-1">
                {search ? "Try a different search." : "New accounts will appear here."}
              </p>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <table className="w-full text-sm hidden md:table">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wide text-[#8C8577] border-b border-[#EFE8DA]">
                    <th className="px-5 py-3 font-medium">User</th>
                    <th className="px-5 py-3 font-medium">Phone</th>
                    <th className="px-5 py-3 font-medium">Role</th>
                    <th className="px-5 py-3 font-medium">Verified</th>
                    <th className="px-5 py-3 font-medium">Joined</th>
                    <th className="px-5 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="border-b border-[#F3EEE2] last:border-0 hover:bg-[#F9F6EF] transition">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={u.avatar?.url || avatar}
                            alt={u.name}
                            className="w-9 h-9 rounded-full object-cover border border-[#EFE8DA]"
                          />
                          <div className="min-w-0">
                            <p className="text-[#2A2420] font-medium truncate">{u.name}</p>
                            <p className="text-xs text-[#8C8577] truncate">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-[#5B564E]">{u.phone || "—"}</td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full capitalize
                            ${u.role === "admin" ? "bg-[#8B1E3F]/10 text-[#8B1E3F]" : "bg-[#8C8577]/10 text-[#5B564E]"}`}
                        >
                          {u.role === "admin" && <ShieldCheck size={11} />}
                          {u.role}
                        </span>
                      </td>
                      <td className="px-5 py-3.5">
                        {u.is_verified ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#3E7A4E]">
                            <BadgeCheck size={13} /> Verified
                          </span>
                        ) : (
                          <span className="text-xs text-[#A79E8E]">Unverified</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 text-[#5B564E]">{formatDate(u.created_at)}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex justify-end">
                          <button
                            onClick={() => setDeleteConfirm({ open: true, id: u.id, name: u.name })}
                            className="w-8 h-8 flex items-center justify-center rounded-lg text-[#5B564E]
                              hover:bg-[#8B1E3F]/6 hover:text-[#8B1E3F] transition"
                            aria-label={`Delete ${u.name}`}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Mobile cards */}
              <div className="md:hidden divide-y divide-[#F3EEE2]">
                {filteredUsers.map((u) => (
                  <div key={u.id} className="p-4 flex items-center gap-3">
                    <img
                      src={u.avatar?.url || avatar}
                      alt={u.name}
                      className="w-10 h-10 rounded-full object-cover border border-[#EFE8DA] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[#2A2420] font-medium truncate">{u.name}</p>
                      <p className="text-xs text-[#8C8577] truncate">{u.email}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize
                            ${u.role === "admin" ? "bg-[#8B1E3F]/10 text-[#8B1E3F]" : "bg-[#8C8577]/10 text-[#5B564E]"}`}
                        >
                          {u.role}
                        </span>
                        {u.is_verified && (
                          <span className="text-xs text-[#3E7A4E] flex items-center gap-0.5">
                            <BadgeCheck size={12} /> Verified
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => setDeleteConfirm({ open: true, id: u.id, name: u.name })}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-[#5B564E]
                        hover:bg-[#8B1E3F]/6 hover:text-[#8B1E3F] transition shrink-0"
                      aria-label={`Delete ${u.name}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Pagination */}
        {maxPage > 1 && (
          <div className="flex items-center justify-between mt-5">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="flex items-center gap-1.5 text-sm font-medium text-[#5B564E] hover:text-[#8B1E3F]
                disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft size={16} /> Previous
            </button>
            <p className="text-xs text-[#8C8577]">
              Page {page} of {maxPage}
            </p>
            <button
              onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
              disabled={page === maxPage}
              className="flex items-center gap-1.5 text-sm font-medium text-[#5B564E] hover:text-[#8B1E3F]
                disabled:opacity-40 disabled:cursor-not-allowed transition"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      {deleteConfirm.open && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-[2px] px-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-lg">
            <h3 className="text-base font-semibold text-[#2A2420]">Delete user?</h3>
            <p className="text-sm text-[#8C8577] mt-2">
              This will permanently remove{" "}
              <span className="font-medium text-[#2A2420]">{deleteConfirm.name}</span>'s account. This
              can't be undone.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setDeleteConfirm({ open: false, id: null, name: "" })}
                className="flex-1 rounded-lg border border-[#E7DFD1] py-2.5 text-sm font-medium text-[#5B564E] hover:bg-[#F5F1E8] transition"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 rounded-lg bg-[#8B1E3F] py-2.5 text-sm font-medium text-white hover:bg-[#6E1731] transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default Users;