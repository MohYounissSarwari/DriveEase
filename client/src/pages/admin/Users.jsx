import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

export default function Users() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    // =========================
    // FETCH USERS
    // =========================

    const fetchUsers = async () => {

        try {

            setLoading(true);

            const response = await api.get("/admin/users");

            setUsers(response.data);
            setError("");

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to load users."
            );

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        fetchUsers();

    }, []);

    // =========================
    // DELETE USER
    // =========================

    const deleteUser = async (id, name) => {

        const confirmed = window.confirm(
            `Are you sure you want to delete ${name}?`
        );

        if (!confirmed) {
            return;
        }

        try {

            setDeletingId(id);

            await api.delete(`/admin/users/${id}`);

            setUsers((currentUsers) =>
                currentUsers.filter(
                    (user) => user.id !== id
                )
            );

        } catch (err) {

            console.error(err);

            alert(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to delete user."
            );

        } finally {

            setDeletingId(null);

        }

    };

    // =========================
    // ROLE STYLE
    // =========================

    const getRoleStyle = (role) => {

        if (role === "Admin") {
            return "bg-purple-100 text-purple-700";
        }

        if (role === "Vehicle Manager") {
            return "bg-blue-100 text-blue-700";
        }

        if (role === "Customer") {
            return "bg-green-100 text-green-700";
        }

        return "bg-slate-100 text-slate-700";

    };

    // =========================
    // PAGE
    // =========================

    return (

        <DashboardLayout>

            <div>

                {/* ========================= */}
                {/* HEADER */}
                {/* ========================= */}

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-slate-800">
                        Users
                    </h1>

                    <p className="mt-2 text-slate-500">
                        View and manage all registered users.
                    </p>

                </div>

                {/* ========================= */}
                {/* ERROR */}
                {/* ========================= */}

                {error && (

                    <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6">
                        {error}
                    </div>

                )}

                {/* ========================= */}
                {/* LOADING */}
                {/* ========================= */}

                {loading && (

                    <div className="bg-white rounded-xl border shadow-sm p-10 text-center">

                        <p className="text-slate-500">
                            Loading users...
                        </p>

                    </div>

                )}

                {/* ========================= */}
                {/* EMPTY */}
                {/* ========================= */}

                {!loading && users.length === 0 && !error && (

                    <div className="bg-white rounded-xl border shadow-sm p-10 text-center">

                        <h2 className="text-xl font-semibold text-slate-700">
                            No Users Found
                        </h2>

                        <p className="text-slate-500 mt-2">
                            There are currently no registered users.
                        </p>

                    </div>

                )}

                {/* ========================= */}
                {/* USERS TABLE */}
                {/* ========================= */}

                {!loading && users.length > 0 && (

                    <div className="bg-white rounded-xl border shadow-sm overflow-hidden">

                        {/* Table Header */}

                        <div className="px-6 py-5 border-b bg-slate-50">

                            <div className="flex items-center justify-between">

                                <div>

                                    <h2 className="text-lg font-semibold text-slate-800">
                                        Registered Users
                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Total users: {users.length}
                                    </p>

                                </div>

                            </div>

                        </div>

                        {/* Table */}

                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead className="border-b">

                                    <tr>

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                            ID
                                        </th>

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                            Full Name
                                        </th>

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                            Email
                                        </th>

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                            Role
                                        </th>

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                            Action
                                        </th>

                                    </tr>

                                </thead>

                                <tbody className="divide-y">

                                    {users.map((user) => (

                                        <tr
                                            key={user.id}
                                            className="hover:bg-slate-50"
                                        >

                                            {/* ID */}

                                            <td className="px-6 py-5 text-slate-500">
                                                #{user.id}
                                            </td>

                                            {/* NAME */}

                                            <td className="px-6 py-5">

                                                <p className="font-semibold text-slate-800">
                                                    {user.fullName}
                                                </p>

                                            </td>

                                            {/* EMAIL */}

                                            <td className="px-6 py-5">

                                                <p className="text-slate-600">
                                                    {user.email}
                                                </p>

                                            </td>

                                            {/* ROLE */}

                                            <td className="px-6 py-5">

                                                <span
                                                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getRoleStyle(
                                                        user.role
                                                    )}`}
                                                >
                                                    {user.role}
                                                </span>

                                            </td>

                                            {/* ACTION */}

                                            <td className="px-6 py-5">

                                                {user.role === "Admin" ? (

                                                    <span className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-lg text-sm font-medium">
                                                        Protected
                                                    </span>

                                                ) : (

                                                    <button
                                                        onClick={() =>
                                                            deleteUser(
                                                                user.id,
                                                                user.fullName
                                                            )
                                                        }
                                                        disabled={
                                                            deletingId === user.id
                                                        }
                                                        className="bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                                                    >

                                                        {deletingId === user.id
                                                            ? "Deleting..."
                                                            : "Delete"}

                                                    </button>

                                                )}

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>

                )}

            </div>

        </DashboardLayout>

    );

}