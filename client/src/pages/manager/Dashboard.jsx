import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

export default function ManagerDashboard() {

    const [stats, setStats] = useState({
        myVehicles: 0,
        totalRentalRequests: 0,
        approvedRentals: 0,
        pendingRentals: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // =========================
    // FETCH DASHBOARD DATA
    // =========================

    const fetchDashboard = async () => {

        try {

            setLoading(true);

            const response =
                await api.get("/vehicles/dashboard");

            setStats(response.data);

            setError("");

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to load dashboard."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchDashboard();

    }, []);


    // =========================
    // STAT CARD
    // =========================

    const StatCard = ({
        title,
        value,
        description
    }) => {

        return (

            <div className="bg-white rounded-xl border shadow-sm p-6">

                <p className="text-sm font-medium text-slate-500">
                    {title}
                </p>

                <p className="text-3xl font-bold text-slate-800 mt-2">
                    {value}
                </p>

                <p className="text-sm text-slate-400 mt-2">
                    {description}
                </p>

            </div>

        );

    };


    return (

        <DashboardLayout>

            <div>

                {/* ========================= */}
                {/* HEADER */}
                {/* ========================= */}

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-slate-800">
                        Manager Dashboard
                    </h1>

                    <p className="text-slate-500 mt-2">
                        Overview of your vehicles and rental requests.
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

                {loading ? (

                    <div className="bg-white rounded-xl border shadow-sm p-10 text-center">

                        <p className="text-slate-500">
                            Loading dashboard...
                        </p>

                    </div>

                ) : (

                    <>

                        {/* ========================= */}
                        {/* STAT CARDS */}
                        {/* ========================= */}

                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

                            <StatCard
                                title="My Vehicles"
                                value={stats.myVehicles}
                                description="Vehicles you manage"
                            />

                            <StatCard
                                title="Rental Requests"
                                value={stats.totalRentalRequests}
                                description="Total requests received"
                            />

                            <StatCard
                                title="Approved Rentals"
                                value={stats.approvedRentals}
                                description="Approved rental requests"
                            />

                            <StatCard
                                title="Pending Rentals"
                                value={stats.pendingRentals}
                                description="Waiting for your decision"
                            />

                        </div>


                        {/* ========================= */}
                        {/* SUMMARY */}
                        {/* ========================= */}

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">


                            {/* RENTAL SUMMARY */}

                            <div className="bg-white rounded-xl border shadow-sm p-6">

                                <h2 className="text-xl font-semibold text-slate-800">
                                    Rental Summary
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Current rental request status
                                </p>


                                <div className="mt-6 space-y-4">


                                    {/* Approved */}

                                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">

                                        <div>

                                            <p className="font-medium text-green-800">
                                                Approved
                                            </p>

                                            <p className="text-sm text-green-600">
                                                Successfully approved rentals
                                            </p>

                                        </div>

                                        <span className="text-2xl font-bold text-green-700">
                                            {stats.approvedRentals}
                                        </span>

                                    </div>


                                    {/* Pending */}

                                    <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">

                                        <div>

                                            <p className="font-medium text-yellow-800">
                                                Pending
                                            </p>

                                            <p className="text-sm text-yellow-600">
                                                Requests waiting for action
                                            </p>

                                        </div>

                                        <span className="text-2xl font-bold text-yellow-700">
                                            {stats.pendingRentals}
                                        </span>

                                    </div>


                                    {/* Total */}

                                    <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">

                                        <div>

                                            <p className="font-medium text-blue-800">
                                                Total Requests
                                            </p>

                                            <p className="text-sm text-blue-600">
                                                All rental requests
                                            </p>

                                        </div>

                                        <span className="text-2xl font-bold text-blue-700">
                                            {stats.totalRentalRequests}
                                        </span>

                                    </div>

                                </div>

                            </div>


                            {/* VEHICLE SUMMARY */}

                            <div className="bg-white rounded-xl border shadow-sm p-6">

                                <h2 className="text-xl font-semibold text-slate-800">
                                    Vehicle Summary
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Your vehicle management overview
                                </p>


                                <div className="mt-6">

                                    <div className="bg-slate-50 rounded-xl p-6 text-center">

                                        <p className="text-5xl font-bold text-blue-600">
                                            {stats.myVehicles}
                                        </p>

                                        <p className="text-lg font-semibold text-slate-700 mt-3">
                                            Vehicles
                                        </p>

                                        <p className="text-sm text-slate-500 mt-1">
                                            Currently registered under your management
                                        </p>

                                    </div>


                                    <div className="mt-6">

                                        <button
                                            onClick={() =>
                                                window.location.href =
                                                "/manager/vehicles"
                                            }
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
                                        >
                                            Manage My Vehicles
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* ========================= */}
                        {/* QUICK ACTIONS */}
                        {/* ========================= */}

                        <div className="bg-white rounded-xl border shadow-sm p-6 mt-8">

                            <h2 className="text-xl font-semibold text-slate-800">
                                Quick Actions
                            </h2>

                            <p className="text-sm text-slate-500 mt-1">
                                Quickly access common manager tasks.
                            </p>


                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">

                                <button
                                    onClick={() =>
                                        window.location.href =
                                        "/manager/vehicles"
                                    }
                                    className="border border-slate-200 hover:border-blue-400 hover:bg-blue-50 rounded-lg p-5 text-left transition"
                                >

                                    <p className="font-semibold text-slate-800">
                                        Manage Vehicles
                                    </p>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Add, edit or remove your vehicles.
                                    </p>

                                </button>


                                <button
                                    onClick={() =>
                                        window.location.href =
                                        "/manager/rentals"
                                    }
                                    className="border border-slate-200 hover:border-green-400 hover:bg-green-50 rounded-lg p-5 text-left transition"
                                >

                                    <p className="font-semibold text-slate-800">
                                        Rental Requests
                                    </p>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Review and approve customer requests.
                                    </p>

                                </button>

                            </div>

                        </div>

                    </>

                )}

            </div>

        </DashboardLayout>

    );

}