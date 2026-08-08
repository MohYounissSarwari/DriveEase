import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

export default function RentalRequests() {

    const [rentals, setRentals] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =========================
    // FETCH RENTAL REQUESTS
    // =========================

    const fetchRentals = async () => {

        try {

            setLoading(true);

            const response = await api.get("/rentals/manager");

            setRentals(response.data);

            setError("");

        } catch (err) {

            console.error("MANAGER RENTALS ERROR:", err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to load rental requests."
            );

        } finally {

            setLoading(false);

        }

    };


    // =========================
    // LOAD DATA
    // =========================

    useEffect(() => {

        fetchRentals();

    }, []);


    // =========================
    // STATUS STYLE
    // =========================

    const getStatusStyle = (status) => {

        if (status === "Approved") {

            return "bg-green-100 text-green-700";

        }

        if (status === "Rejected") {

            return "bg-red-100 text-red-700";

        }

        return "bg-yellow-100 text-yellow-700";

    };


    // =========================
    // FORMAT DATE
    // =========================

    const formatDate = (date) => {

        if (!date) {
            return "N/A";
        }

        return new Date(date).toLocaleDateString();

    };


    // =========================
    // PAGE
    // =========================

    return (

        <DashboardLayout>

            <div>

                {/* ========================= */}
                {/* HEADING */}
                {/* ========================= */}

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-slate-800">
                        Rental Requests
                    </h1>

                    <p className="mt-2 text-slate-500">
                        View rental requests submitted for your vehicles.
                    </p>

                </div>


                {/* ========================= */}
                {/* INFORMATION MESSAGE */}
                {/* ========================= */}

                <div className="bg-blue-50 border border-blue-200 text-blue-700 rounded-lg p-4 mb-6">

                    <p className="text-sm">

                        You can view rental requests for your vehicles.
                        Rental approval and rejection are handled by the
                        Administrator.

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
                            Loading rental requests...
                        </p>

                    </div>

                )}


                {/* ========================= */}
                {/* EMPTY */}
                {/* ========================= */}

                {!loading &&
                    rentals.length === 0 &&
                    !error && (

                        <div className="bg-white rounded-xl border shadow-sm p-10 text-center">

                            <h2 className="text-xl font-semibold text-slate-700">
                                No Rental Requests
                            </h2>

                            <p className="text-slate-500 mt-2">
                                There are currently no rental requests
                                for your vehicles.
                            </p>

                        </div>

                    )}


                {/* ========================= */}
                {/* RENTAL TABLE */}
                {/* ========================= */}

                {!loading &&
                    rentals.length > 0 && (

                        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">

                            {/* ========================= */}
                            {/* TABLE HEADER */}
                            {/* ========================= */}

                            <div className="px-6 py-5 border-b bg-slate-50">

                                <h2 className="text-lg font-semibold text-slate-800">
                                    Rental Requests
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Total requests: {rentals.length}
                                </p>

                            </div>


                            <div className="overflow-x-auto">

                                <table className="w-full">

                                    {/* ========================= */}
                                    {/* TABLE HEAD */}
                                    {/* ========================= */}

                                    <thead className="bg-slate-50 border-b">

                                        <tr>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Vehicle
                                            </th>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Customer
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


                                    {/* ========================= */}
                                    {/* TABLE BODY */}
                                    {/* ========================= */}

                                    <tbody className="divide-y">

                                        {rentals.map((rental) => (

                                            <tr
                                                key={rental.id}
                                                className="hover:bg-slate-50"
                                            >

                                                {/* ========================= */}
                                                {/* VEHICLE */}
                                                {/* ========================= */}

                                                <td className="px-6 py-5">

                                                    <div>

                                                        <p className="font-semibold text-slate-800">

                                                            {rental.Vehicle?.name ||
                                                                "Unknown Vehicle"}

                                                        </p>

                                                        <p className="text-sm text-slate-500">

                                                            {rental.Vehicle?.brand ||
                                                                "Unknown Brand"}

                                                            {" • "}

                                                            {rental.Vehicle?.model ||
                                                                "Unknown Model"}

                                                        </p>

                                                    </div>

                                                </td>


                                                {/* ========================= */}
                                                {/* CUSTOMER */}
                                                {/* ========================= */}

                                                <td className="px-6 py-5">

                                                    <div>

                                                        <p className="font-semibold text-slate-800">

                                                            {rental.Customer?.fullName ||
                                                                "Unknown Customer"}

                                                        </p>

                                                        <p className="text-sm text-slate-500">

                                                            {rental.Customer?.email ||
                                                                "No email available"}

                                                        </p>

                                                    </div>

                                                </td>


                                                {/* ========================= */}
                                                {/* START DATE */}
                                                {/* ========================= */}

                                                <td className="px-6 py-5 text-slate-600">

                                                    {formatDate(
                                                        rental.startDate
                                                    )}

                                                </td>


                                                {/* ========================= */}
                                                {/* END DATE */}
                                                {/* ========================= */}

                                                <td className="px-6 py-5 text-slate-600">

                                                    {formatDate(
                                                        rental.endDate
                                                    )}

                                                </td>


                                                {/* ========================= */}
                                                {/* STATUS */}
                                                {/* ========================= */}

                                                <td className="px-6 py-5">

                                                    <span
                                                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(
                                                            rental.status
                                                        )}`}
                                                    >

                                                        {rental.status}

                                                    </span>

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