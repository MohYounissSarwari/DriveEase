import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

export default function MyRentals() {

    const [rentals, setRentals] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // =========================
    // FETCH MY RENTALS
    // =========================

    const fetchRentals = async () => {

        try {

            setLoading(true);

            const response = await api.get("/rentals");

            setRentals(response.data);

            setError("");

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.message ||
                "Failed to load your rentals."
            );

        } finally {

            setLoading(false);

        }

    };


    // =========================
    // LOAD RENTALS
    // =========================

    useEffect(() => {

        fetchRentals();

    }, []);


    // =========================
    // CALCULATE RENTAL DAYS
    // =========================

    const calculateDays = (startDate, endDate) => {

        const start = new Date(startDate);

        const end = new Date(endDate);

        const difference =
            end.getTime() - start.getTime();

        const days =
            Math.ceil(
                difference / (1000 * 60 * 60 * 24)
            );

        return days > 0 ? days : 1;

    };


    // =========================
    // FORMAT DATE
    // =========================

    const formatDate = (date) => {

        return new Date(date).toLocaleDateString(
            "en-US",
            {
                year: "numeric",
                month: "short",
                day: "numeric"
            }
        );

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
                        My Rentals
                    </h1>

                    <p className="mt-2 text-slate-500">
                        View and track all your vehicle rental requests.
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
                            Loading your rentals...
                        </p>

                    </div>

                )}


                {/* ========================= */}
                {/* EMPTY */}
                {/* ========================= */}

                {!loading &&
                    !error &&
                    rentals.length === 0 && (

                        <div className="bg-white rounded-xl border shadow-sm p-10 text-center">

                            <h2 className="text-xl font-semibold text-slate-700">
                                No Rentals Yet
                            </h2>

                            <p className="text-slate-500 mt-2">
                                You have not made any rental requests yet.
                            </p>

                        </div>

                    )}


                {/* ========================= */}
                {/* RENTALS */}
                {/* ========================= */}

                {!loading &&
                    !error &&
                    rentals.length > 0 && (

                        <div className="space-y-6">

                            {rentals.map((rental) => {

                                const vehicle =
                                    rental.Vehicle;

                                const days =
                                    calculateDays(
                                        rental.startDate,
                                        rental.endDate
                                    );

                                const dailyPrice =
                                    Number(
                                        vehicle?.dailyPrice || 0
                                    );

                                const totalPrice =
                                    days * dailyPrice;


                                return (

                                    <div
                                        key={rental.id}
                                        className="bg-white rounded-xl border shadow-sm overflow-hidden"
                                    >

                                        <div className="grid grid-cols-1 md:grid-cols-4">

                                            {/* ========================= */}
                                            {/* VEHICLE IMAGE */}
                                            {/* ========================= */}

                                            <div className="h-56 md:h-full bg-slate-100">

                                                {vehicle?.image ? (

                                                    <img
                                                        src={`http://localhost:5000/uploads/${vehicle.image}`}
                                                        alt={
                                                            vehicle.name ||
                                                            "Vehicle"
                                                        }
                                                        className="w-full h-full object-cover"
                                                    />

                                                ) : (

                                                    <div className="w-full h-full min-h-[220px] flex items-center justify-center text-slate-400">

                                                        No Image

                                                    </div>

                                                )}

                                            </div>


                                            {/* ========================= */}
                                            {/* VEHICLE INFORMATION */}
                                            {/* ========================= */}

                                            <div className="md:col-span-2 p-6">

                                                <div className="flex justify-between items-start gap-4">

                                                    <div>

                                                        <p className="text-sm text-slate-500">

                                                            {vehicle?.brand ||
                                                                "Unknown Brand"}

                                                        </p>

                                                        <h2 className="text-2xl font-bold text-slate-800">

                                                            {vehicle?.name ||
                                                                "Unknown Vehicle"}

                                                        </h2>

                                                        <p className="text-sm text-slate-500 mt-1">

                                                            {vehicle?.model ||
                                                                "Unknown Model"}

                                                            {" • "}

                                                            {vehicle?.year ||
                                                                "N/A"}

                                                        </p>

                                                    </div>


                                                    {/* STATUS */}

                                                    <span
                                                        className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(
                                                            rental.status
                                                        )}`}
                                                    >

                                                        {rental.status}

                                                    </span>

                                                </div>


                                                {/* ========================= */}
                                                {/* DATES */}
                                                {/* ========================= */}

                                                <div className="grid grid-cols-2 gap-4 mt-6">

                                                    <div className="bg-slate-50 rounded-lg p-4">

                                                        <p className="text-sm text-slate-500">
                                                            Start Date
                                                        </p>

                                                        <p className="font-semibold text-slate-800 mt-1">

                                                            {formatDate(
                                                                rental.startDate
                                                            )}

                                                        </p>

                                                    </div>


                                                    <div className="bg-slate-50 rounded-lg p-4">

                                                        <p className="text-sm text-slate-500">
                                                            End Date
                                                        </p>

                                                        <p className="font-semibold text-slate-800 mt-1">

                                                            {formatDate(
                                                                rental.endDate
                                                            )}

                                                        </p>

                                                    </div>

                                                </div>


                                                {/* ========================= */}
                                                {/* RENTAL INFORMATION */}
                                                {/* ========================= */}

                                                <div className="grid grid-cols-2 gap-4 mt-4">

                                                    <div>

                                                        <p className="text-sm text-slate-500">
                                                            Rental Duration
                                                        </p>

                                                        <p className="font-semibold text-slate-800">

                                                            {days} day
                                                            {days !== 1
                                                                ? "s"
                                                                : ""}

                                                        </p>

                                                    </div>


                                                    <div>

                                                        <p className="text-sm text-slate-500">
                                                            Daily Price
                                                        </p>

                                                        <p className="font-semibold text-blue-600">

                                                            Rs.{" "}
                                                            {dailyPrice.toLocaleString()}

                                                            /day

                                                        </p>

                                                    </div>

                                                </div>

                                            </div>


                                            {/* ========================= */}
                                            {/* PRICE */}
                                            {/* ========================= */}

                                            <div className="border-t md:border-t-0 md:border-l p-6 flex flex-col justify-center">

                                                <p className="text-sm text-slate-500">
                                                    Total Rental Price
                                                </p>

                                                <p className="text-2xl font-bold text-blue-600 mt-1">

                                                    Rs.{" "}
                                                    {totalPrice.toLocaleString()}

                                                </p>


                                                <p className="text-xs text-slate-400 mt-2">

                                                    {days} day
                                                    {days !== 1
                                                        ? "s"
                                                        : ""}{" "}
                                                    × Rs.{" "}
                                                    {dailyPrice.toLocaleString()}

                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                );

                            })}

                        </div>

                    )}

            </div>

        </DashboardLayout>

    );

}