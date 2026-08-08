import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

export default function VehicleDetails() {

    const { id } = useParams();

    const [vehicle, setVehicle] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [startDate, setStartDate] = useState("");

    const [endDate, setEndDate] = useState("");

    const [rentLoading, setRentLoading] = useState(false);

    const [rentMessage, setRentMessage] = useState("");

    const [rentError, setRentError] = useState("");


    // =========================
    // GET VEHICLE
    // =========================

    useEffect(() => {

        const fetchVehicle = async () => {

            try {

                const response = await api.get(`/vehicles/${id}`);

                setVehicle(response.data);

            } catch (err) {

                console.error(err);

                setError(
                    err.response?.data?.message ||
                    "Failed to load vehicle."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchVehicle();

    }, [id]);


    // =========================
    // RENT VEHICLE
    // =========================

    const handleRent = async (e) => {

        e.preventDefault();

        setRentMessage("");
        setRentError("");


        if (!startDate || !endDate) {

            setRentError("Please select both start and end dates.");

            return;

        }


        if (startDate >= endDate) {

            setRentError("End date must be after start date.");

            return;

        }


        try {

            setRentLoading(true);

            const response = await api.post("/rentals", {

                vehicleId: vehicle.id,

                startDate: startDate,

                endDate: endDate

            });


            setRentMessage(
                response.data?.message ||
                "Rental request submitted successfully."
            );


            setStartDate("");

            setEndDate("");


        } catch (err) {

            console.error(err);

            setRentError(
                err.response?.data?.message ||
                "Failed to submit rental request."
            );

        } finally {

            setRentLoading(false);

        }

    };


    // =========================
    // LOADING
    // =========================

    if (loading) {

        return (

            <DashboardLayout>

                <div className="text-center py-10 text-slate-500">

                    Loading vehicle...

                </div>

            </DashboardLayout>

        );

    }


    // =========================
    // ERROR
    // =========================

    if (error) {

        return (

            <DashboardLayout>

                <div className="text-center py-10">

                    <p className="text-red-500 mb-4">
                        {error}
                    </p>

                    <Link
                        to="/vehicles"
                        className="text-blue-600 hover:underline"
                    >
                        ← Back to Vehicles
                    </Link>

                </div>

            </DashboardLayout>

        );

    }


    // =========================
    // VEHICLE NOT FOUND
    // =========================

    if (!vehicle) {

        return (

            <DashboardLayout>

                <div className="text-center py-10">

                    <p className="text-slate-500">
                        Vehicle not found.
                    </p>

                    <Link
                        to="/vehicles"
                        className="text-blue-600 hover:underline"
                    >
                        ← Back to Vehicles
                    </Link>

                </div>

            </DashboardLayout>

        );

    }


    // =========================
    // PAGE
    // =========================

    return (

        <DashboardLayout>

            <div>

                {/* Back Button */}

                <Link
                    to="/vehicles"
                    className="inline-block mb-6 text-blue-600 hover:underline"
                >
                    ← Back to Vehicles
                </Link>


                {/* Vehicle Details */}

                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">

                    <div className="grid grid-cols-1 lg:grid-cols-2">


                        {/* ========================= */}
                        {/* IMAGE */}
                        {/* ========================= */}

                        <div className="bg-slate-100 min-h-[400px]">

                            {vehicle.image ? (

                                <img
                                    src={`http://localhost:5000/uploads/${vehicle.image}`}
                                    alt={vehicle.name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {

                                        e.currentTarget.style.display = "none";

                                        e.currentTarget.nextElementSibling.style.display = "flex";

                                    }}
                                />

                            ) : null}


                            <div
                                className={`w-full h-full min-h-[400px] items-center justify-center text-slate-400 ${
                                    vehicle.image ? "hidden" : "flex"
                                }`}
                            >
                                No Image Available
                            </div>

                        </div>


                        {/* ========================= */}
                        {/* INFORMATION */}
                        {/* ========================= */}

                        <div className="p-8">


                            {/* Name */}

                            <div className="flex justify-between items-start gap-4">

                                <div>

                                    <p className="text-sm text-slate-500">
                                        {vehicle.brand}
                                    </p>

                                    <h1 className="text-3xl font-bold text-slate-800 mt-1">
                                        {vehicle.name}
                                    </h1>

                                    <p className="text-slate-500 mt-1">
                                        {vehicle.model} • {vehicle.year}
                                    </p>

                                </div>


                                {/* Availability */}

                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                        vehicle.availability
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                    }`}
                                >
                                    {vehicle.availability
                                        ? "Available"
                                        : "Unavailable"}
                                </span>

                            </div>


                            {/* Price */}

                            <div className="mt-6">

                                <span className="text-3xl font-bold text-blue-600">
                                    Rs. {vehicle.dailyPrice}
                                </span>

                                <span className="text-slate-500">
                                    /day
                                </span>

                            </div>


                            {/* Vehicle Information */}

                            <div className="grid grid-cols-2 gap-4 mt-8">


                                <div className="bg-slate-50 p-4 rounded-lg">

                                    <p className="text-sm text-slate-500">
                                        Category
                                    </p>

                                    <p className="font-semibold text-slate-800 mt-1">
                                        {vehicle.category}
                                    </p>

                                </div>


                                <div className="bg-slate-50 p-4 rounded-lg">

                                    <p className="text-sm text-slate-500">
                                        Transmission
                                    </p>

                                    <p className="font-semibold text-slate-800 mt-1">
                                        {vehicle.transmission}
                                    </p>

                                </div>


                                <div className="bg-slate-50 p-4 rounded-lg">

                                    <p className="text-sm text-slate-500">
                                        Fuel Type
                                    </p>

                                    <p className="font-semibold text-slate-800 mt-1">
                                        {vehicle.fuelType}
                                    </p>

                                </div>


                                <div className="bg-slate-50 p-4 rounded-lg">

                                    <p className="text-sm text-slate-500">
                                        Year
                                    </p>

                                    <p className="font-semibold text-slate-800 mt-1">
                                        {vehicle.year}
                                    </p>

                                </div>

                            </div>


                            {/* Description */}

                            {vehicle.description && (

                                <div className="mt-8">

                                    <h2 className="text-lg font-semibold text-slate-800">
                                        Description
                                    </h2>

                                    <p className="text-slate-600 mt-2 leading-relaxed">
                                        {vehicle.description}
                                    </p>

                                </div>

                            )}


                            {/* ========================= */}
                            {/* RENT VEHICLE */}
                            {/* ========================= */}

                            {vehicle.availability ? (

                                <form
                                    onSubmit={handleRent}
                                    className="mt-8 border-t pt-6"
                                >

                                    <h2 className="text-xl font-semibold text-slate-800 mb-4">
                                        Rent This Vehicle
                                    </h2>


                                    {/* Dates */}

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                                        {/* Start Date */}

                                        <div>

                                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                                Start Date
                                            </label>

                                            <input
                                                type="date"
                                                value={startDate}
                                                onChange={(e) =>
                                                    setStartDate(e.target.value)
                                                }
                                                min={
                                                    new Date()
                                                        .toISOString()
                                                        .split("T")[0]
                                                }
                                                className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                            />

                                        </div>


                                        {/* End Date */}

                                        <div>

                                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                                End Date
                                            </label>

                                            <input
                                                type="date"
                                                value={endDate}
                                                onChange={(e) =>
                                                    setEndDate(e.target.value)
                                                }
                                                min={
                                                    startDate ||
                                                    new Date()
                                                        .toISOString()
                                                        .split("T")[0]
                                                }
                                                className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                                            />

                                        </div>

                                    </div>


                                    {/* Error */}

                                    {rentError && (

                                        <div className="mt-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
                                            {rentError}
                                        </div>

                                    )}


                                    {/* Success */}

                                    {rentMessage && (

                                        <div className="mt-4 bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-lg">
                                            {rentMessage}
                                        </div>

                                    )}


                                    {/* Submit */}

                                    <button
                                        type="submit"
                                        disabled={rentLoading}
                                        className="w-full mt-5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-3 rounded-lg font-semibold transition"
                                    >

                                        {rentLoading
                                            ? "Submitting Request..."
                                            : "Submit Rental Request"}

                                    </button>

                                </form>

                            ) : (

                                <div className="mt-8">

                                    <button
                                        disabled
                                        className="w-full bg-slate-300 text-slate-500 py-3 rounded-lg font-semibold cursor-not-allowed"
                                    >
                                        Vehicle Unavailable
                                    </button>

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );

}