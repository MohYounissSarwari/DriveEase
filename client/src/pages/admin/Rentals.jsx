import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

export default function Rentals() {

    const [rentals, setRentals] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [processingId, setProcessingId] = useState(null);


    // =========================
    // FETCH ALL RENTALS
    // =========================

    const fetchRentals = async () => {

        try {

            setLoading(true);

            const response = await api.get("/admin/rentals");

            setRentals(response.data);

            setError("");

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to load rental requests."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchRentals();

    }, []);


    // =========================
    // APPROVE RENTAL
    // =========================

    const approveRental = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to approve this rental request?"
        );

        if (!confirmed) {
            return;
        }

        try {

            setProcessingId(id);

            await api.patch(`/admin/rentals/${id}/approve`);

            await fetchRentals();

        } catch (err) {

            console.error(err);

            alert(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to approve rental request."
            );

        } finally {

            setProcessingId(null);

        }

    };


    // =========================
    // REJECT RENTAL
    // =========================

    const rejectRental = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to reject this rental request?"
        );

        if (!confirmed) {
            return;
        }

        try {

            setProcessingId(id);

            await api.patch(`/admin/rentals/${id}/reject`);

            await fetchRentals();

        } catch (err) {

            console.error(err);

            alert(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to reject rental request."
            );

        } finally {

            setProcessingId(null);

        }

    };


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
    // LOADING
    // =========================

    if (loading) {

        return (

            <DashboardLayout>

                <div className="bg-white rounded-xl border shadow-sm p-10 text-center">

                    <p className="text-slate-500">
                        Loading rental requests...
                    </p>

                </div>

            </DashboardLayout>

        );

    }


    return (

        <DashboardLayout>

            <div>

                {/* ========================= */}
                {/* HEADER */}
                {/* ========================= */}

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-slate-800">
                        Rental Requests
                    </h1>

                    <p className="mt-2 text-slate-500">
                        View and manage all rental requests in the system.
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
                {/* EMPTY */}
                {/* ========================= */}

                {!error && rentals.length === 0 && (

                    <div className="bg-white rounded-xl border shadow-sm p-10 text-center">

                        <h2 className="text-xl font-semibold text-slate-700">
                            No Rental Requests
                        </h2>

                        <p className="text-slate-500 mt-2">
                            There are currently no rental requests.
                        </p>

                    </div>

                )}


                {/* ========================= */}
                {/* RENTALS TABLE */}
                {/* ========================= */}

                {rentals.length > 0 && (

                    <div className="bg-white rounded-xl border shadow-sm overflow-hidden">

                        {/* TABLE HEADER */}

                        <div className="px-6 py-5 border-b bg-slate-50">

                            <h2 className="text-lg font-semibold text-slate-800">
                                All Rental Requests
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                                Total requests: {rentals.length}
                            </p>

                        </div>


                        {/* TABLE */}

                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead className="border-b">

                                    <tr>

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                            ID
                                        </th>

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

                                        <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                            Action
                                        </th>

                                    </tr>

                                </thead>


                                <tbody className="divide-y">

                                    {rentals.map((rental) => (

                                        <tr
                                            key={rental.id}
                                            className="hover:bg-slate-50"
                                        >

                                            {/* ========================= */}
                                            {/* ID */}
                                            {/* ========================= */}

                                            <td className="px-6 py-5 text-slate-500">
                                                #{rental.id}
                                            </td>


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
                                                        {rental.Vehicle?.brand || ""}
                                                        {" • "}
                                                        {rental.Vehicle?.model || ""}
                                                    </p>

                                                </div>

                                            </td>


                                            {/* ========================= */}
                                            {/* CUSTOMER */}
                                            {/* ========================= */}

                                            <td className="px-6 py-5">

                                                {rental.User ? (

                                                    <div>

                                                        <p className="font-semibold text-slate-800">
                                                            {rental.User.fullName}
                                                        </p>

                                                        <p className="text-sm text-slate-500">
                                                            {rental.User.email}
                                                        </p>

                                                    </div>

                                                ) : rental.Customer ? (

                                                    <div>

                                                        <p className="font-semibold text-slate-800">
                                                            {rental.Customer.fullName}
                                                        </p>

                                                        <p className="text-sm text-slate-500">
                                                            {rental.Customer.email}
                                                        </p>

                                                    </div>

                                                ) : (

                                                    <span className="text-slate-500">
                                                        Customer #{rental.customerId}
                                                    </span>

                                                )}

                                            </td>


                                            {/* ========================= */}
                                            {/* START DATE */}
                                            {/* ========================= */}

                                            <td className="px-6 py-5 text-slate-600">

                                                {rental.startDate}

                                            </td>


                                            {/* ========================= */}
                                            {/* END DATE */}
                                            {/* ========================= */}

                                            <td className="px-6 py-5 text-slate-600">

                                                {rental.endDate}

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


                                            {/* ========================= */}
                                            {/* ACTION */}
                                            {/* ========================= */}

                                            <td className="px-6 py-5">

                                                {rental.status === "Pending" ? (

                                                    <div className="flex gap-2">

                                                        <button
                                                            onClick={() =>
                                                                approveRental(
                                                                    rental.id
                                                                )
                                                            }
                                                            disabled={
                                                                processingId ===
                                                                rental.id
                                                            }
                                                            className="bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white px-3 py-2 rounded-lg text-sm font-medium transition"
                                                        >

                                                            {processingId ===
                                                            rental.id
                                                                ? "Processing..."
                                                                : "Approve"}

                                                        </button>


                                                        <button
                                                            onClick={() =>
                                                                rejectRental(
                                                                    rental.id
                                                                )
                                                            }
                                                            disabled={
                                                                processingId ===
                                                                rental.id
                                                            }
                                                            className="bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white px-3 py-2 rounded-lg text-sm font-medium transition"
                                                        >

                                                            Reject

                                                        </button>

                                                    </div>

                                                ) : (

                                                    <span className="text-sm text-slate-400">
                                                        No action
                                                    </span>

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