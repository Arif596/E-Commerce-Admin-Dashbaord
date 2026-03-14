import React, { useEffect, useState } from "react";
import avatar from "../assets/avatar.jpg";
import { useDispatch, useSelector } from "react-redux";
import Header from "./Header";
import { DeleteUser, fetchAllUsers } from "../store/slices/adminSlice";

const Users = () => {
  const [page, setPage] = useState(1);
  const { loading, users, totalUsers } = useSelector((state) => state.admin);
  const dispatch = useDispatch();
  const [maxPage, setMaxPage] = useState(null);

  useEffect(() => {
    dispatch(fetchAllUsers(page)); // ✅ FIX: page pass kiya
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

  const handleDeleteUser = (id) => {
    if (totalUsers === 11) setMaxPage(1);
    dispatch(DeleteUser(id, page));
  };

  return (
    <>
      <main className="p-[10px] w-full">
        <div className="flex-1 md:p-6">
          <Header />
          <h1 className="text-2xl font-bold">All Users</h1>
          <p className="text-sm text-gray-600 mb-6">Manage All Your website's Users</p>

          <div className="p-4 sm:p-8 bg-gray-50 min-h-screen">
            <div className={`overflow-x-auto rounded-lg ${loading ? "p-10" : users && users.length > 0 ? "shadow-lg" : ""}`}>
              {loading ? (
                <div className="flex justify-center items-center py-20">
                  <div className="w-14 h-14 border-4 border-blue-500 border-r-transparent rounded-full animate-spin" />
                </div>
              ) : users && users.length > 0 ? (
                <>
                  <table className="min-w-full bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <thead className="bg-blue-100 text-gray-700">
                      <tr>
                        <th className="py-3 px-4 text-left">Avatar</th>
                        <th className="py-3 px-4 text-left">Name</th>
                        <th className="py-3 px-4 text-left">Email</th>
                        <th className="py-3 px-4 text-left">Registered On</th>
                        <th className="py-3 px-4 text-left">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user, index) => (
                        <tr key={user._id || index} className="border-t hover:bg-gray-50 transition-colors">
                          <td className="py-3 px-4">
                            <img className="w-10 h-10 rounded-full object-cover" src={user?.avatar?.url || avatar} alt={user?.name || "avatar"} />
                          </td>
                          <td className="px-3 py-4">{user?.name}</td>
                          <td className="px-3 py-4">{user?.email}</td>
                          <td className="px-3 py-4">{new Date(user?.createdAt || user?.created_at).toLocaleDateString()}</td>
                          <td className="px-3 py-4">
                           <button
                              className="text-white rounded-md cursor-pointer px-3 py-2 font-semibold bg-red-500 hover:bg-red-600 active:scale-95 transition-all"
                              onClick={() => handleDeleteUser(user.id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {maxPage > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-6 mb-5">
                      <button onClick={() => setPage((p) => Math.max(p - 1, 1))} disabled={page === 1} className="px-4 py-2 text-sm rounded-md border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all">← Prev</button>
                      {Array.from({ length: maxPage }, (_, i) => i + 1).map((p) => (
                        <button key={p} onClick={() => setPage(p)} className={`px-4 py-2 text-sm rounded-md border transition-all ${page === p ? "bg-blue-500 text-white border-blue-500 font-semibold" : "bg-white border-gray-300 hover:bg-gray-100 text-gray-700"}`}>{p}</button>
                      ))}
                      <button onClick={() => setPage((p) => Math.min(p + 1, maxPage))} disabled={page === maxPage} className="px-4 py-2 text-sm rounded-md border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all">Next →</button>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                  <h3 className="text-lg font-medium text-gray-500">No Users Found</h3>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Users;