import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

export default function Dashboard() {

    const [stats, setStats] = useState({
        myRentals: 0,
        approved: 0,
        pending: 0,
        rejected: 0
    });

    const [rentals, setRentals] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const [statsResponse, rentalsResponse] =
                    await Promise.all([
                        api.get("/rentals/dashboard"),
                        api.get("/rentals/")
                    ]);

                setStats(statsResponse.data);
                setRentals(rentalsResponse.data);

            } catch (err) {

                console.error(err);

                setError(
                    err.response?.data?.message ||
                    "Failed to load dashboard."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchDashboard();

    }, []);

    return (

        <DashboardLayout>

            <div>

                <h1 className="text-3xl font-bold text-slate-800">
                    Customer Dashboard
                </h1>

                <p className="mt-2 text-slate-500">
                    Manage your vehicle rentals.
                </p>

                {loading && (
                    <p className="mt-8 text-slate-500">
                        Loading dashboard...
                    </p>
                )}

                {error && (
                    <p className="mt-8 text-red-500">
                        {error}
                    </p>
                )}

                {!loading && !error && (

                    <>

                        {/* Statistics */}

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">

                            <div className="bg-white p-6 rounded-xl shadow-sm border">

                                <p className="text-slate-500">
                                    Total Rentals
                                </p>

                                <h2 className="text-3xl font-bold mt-2 text-slate-800">
                                    {stats.myRentals}
                                </h2>

                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-sm border">

                                <p className="text-slate-500">
                                    Pending
                                </p>

                                <h2 className="text-3xl font-bold mt-2 text-yellow-600">
                                    {stats.pending}
                                </h2>

                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-sm border">

                                <p className="text-slate-500">
                                    Approved
                                </p>

                                <h2 className="text-3xl font-bold mt-2 text-green-600">
                                    {stats.approved}
                                </h2>

                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-sm border">

                                <p className="text-slate-500">
                                    Rejected
                                </p>

                                <h2 className="text-3xl font-bold mt-2 text-red-600">
                                    {stats.rejected}
                                </h2>

                            </div>

                        </div>


                        {/* Rental Table */}

                        <div className="mt-10">

                            <div className="flex justify-between items-center mb-4">

                                <div>

                                    <h2 className="text-2xl font-bold text-slate-800">
                                        Recent Rentals
                                    </h2>

                                    <p className="text-slate-500 text-sm mt-1">
                                        Your latest rental requests
                                    </p>

                                </div>

                            </div>


                            <div className="bg-white rounded-xl shadow-sm border overflow-hidden">

                                {rentals.length === 0 ? (

                                    <div className="p-8 text-center text-slate-500">

                                        You have no rental requests yet.

                                    </div>

                                ) : (

                                    <div className="overflow-x-auto">

                                        <table className="w-full">

                                            <thead className="bg-slate-50 border-b">

                                                <tr>

                                                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                        Vehicle
                                                    </th>

                                                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                        Start Date
                                                    </th>

                                                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                        End Date
                                                    </th>

                                                    <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                        Status
                                                    </th>

                                                </tr>

                                            </thead>

                                            <tbody>

                                                {rentals.map((rental) => (

                                                    <tr
                                                        key={rental.id}
                                                        className="border-b last:border-b-0 hover:bg-slate-50"
                                                    >

                                                        <td className="px-6 py-4">

                                                            <div className="font-medium text-slate-800">

                                                                {rental.Vehicle?.name ||
                                                                    "Vehicle"}

                                                            </div>

                                                            <div className="text-sm text-slate-500">

                                                                {rental.Vehicle?.brand ||
                                                                    ""}

                                                            </div>

                                                        </td>

                                                        <td className="px-6 py-4 text-slate-600">

                                                            {rental.startDate}

                                                        </td>

                                                        <td className="px-6 py-4 text-slate-600">

                                                            {rental.endDate}

                                                        </td>

                                                        <td className="px-6 py-4">

                                                            <span
                                                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                                    rental.status === "Approved"
                                                                        ? "bg-green-100 text-green-700"
                                                                        : rental.status === "Rejected"
                                                                        ? "bg-red-100 text-red-700"
                                                                        : "bg-yellow-100 text-yellow-700"
                                                                }`}
                                                            >

                                                                {rental.status}

                                                            </span>

                                                        </td>

                                                    </tr>

                                                ))}

                                            </tbody>

                                        </table>

                                    </div>

                                )}

                            </div>

                        </div>

                    </>

                )}

            </div>

        </DashboardLayout>

    );
}