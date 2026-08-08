import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

export default function Dashboard() {

    const [stats, setStats] = useState({
        totalUsers: 0,
        totalVehicles: 0,
        totalRentals: 0,
        pendingRentals: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // =========================
    // FETCH DASHBOARD
    // =========================

    const fetchDashboard = async () => {

        try {

            setLoading(true);

            const response =
                await api.get("/admin/dashboard");

            setStats(response.data);

            setError("");

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to load admin dashboard."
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
                        Admin Dashboard
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Manage users, vehicles, and rental requests.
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
                                title="Total Users"
                                value={stats.totalUsers}
                                description="Registered users"
                            />

                            <StatCard
                                title="Total Vehicles"
                                value={stats.totalVehicles}
                                description="Vehicles in the system"
                            />

                            <StatCard
                                title="Total Rentals"
                                value={stats.totalRentals}
                                description="All rental requests"
                            />

                            <StatCard
                                title="Pending Rentals"
                                value={stats.pendingRentals}
                                description="Waiting for approval"
                            />

                        </div>


                        {/* ========================= */}
                        {/* SYSTEM SUMMARY */}
                        {/* ========================= */}

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">


                            {/* USER SUMMARY */}

                            <div className="bg-white rounded-xl border shadow-sm p-6">

                                <h2 className="text-xl font-semibold text-slate-800">
                                    User Management
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Manage registered users.
                                </p>


                                <div className="mt-6 bg-slate-50 rounded-xl p-6 text-center">

                                    <p className="text-5xl font-bold text-blue-600">
                                        {stats.totalUsers}
                                    </p>

                                    <p className="text-lg font-semibold text-slate-700 mt-3">
                                        Registered Users
                                    </p>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Customers, managers and administrators
                                    </p>

                                </div>


                                <Link
                                    to="/admin/users"
                                    className="block text-center mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
                                >
                                    Manage Users
                                </Link>

                            </div>


                            {/* RENTAL SUMMARY */}

                            <div className="bg-white rounded-xl border shadow-sm p-6">

                                <h2 className="text-xl font-semibold text-slate-800">
                                    Rental Management
                                </h2>

                                <p className="text-sm text-slate-500 mt-1">
                                    Monitor and manage rental requests.
                                </p>


                                <div className="mt-6 space-y-4">


                                    {/* Total Rentals */}

                                    <div className="flex items-center justify-between bg-blue-50 rounded-lg p-4">

                                        <div>

                                            <p className="font-medium text-blue-800">
                                                Total Rentals
                                            </p>

                                            <p className="text-sm text-blue-600">
                                                All rental requests
                                            </p>

                                        </div>

                                        <span className="text-2xl font-bold text-blue-700">
                                            {stats.totalRentals}
                                        </span>

                                    </div>


                                    {/* Pending */}

                                    <div className="flex items-center justify-between bg-yellow-50 rounded-lg p-4">

                                        <div>

                                            <p className="font-medium text-yellow-800">
                                                Pending
                                            </p>

                                            <p className="text-sm text-yellow-600">
                                                Awaiting approval
                                            </p>

                                        </div>

                                        <span className="text-2xl font-bold text-yellow-700">
                                            {stats.pendingRentals}
                                        </span>

                                    </div>

                                </div>


                                <Link
                                    to="/admin/rentals"
                                    className="block text-center mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
                                >
                                    Manage Rentals
                                </Link>

                            </div>

                        </div>


                        {/* ========================= */}
                        {/* VEHICLE SUMMARY */}
                        {/* ========================= */}

                        <div className="bg-white rounded-xl border shadow-sm p-6 mt-8">

                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                                <div>

                                    <h2 className="text-xl font-semibold text-slate-800">
                                        Vehicle Overview
                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Total vehicles currently registered in DriveEase.
                                    </p>

                                </div>

                                <div className="text-left md:text-right">

                                    <p className="text-4xl font-bold text-purple-600">
                                        {stats.totalVehicles}
                                    </p>

                                    <p className="text-sm text-slate-500">
                                        Vehicles
                                    </p>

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
                                Quickly access common administrator tasks.
                            </p>


                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">


                                <Link
                                    to="/admin/users"
                                    className="border border-slate-200 hover:border-blue-400 hover:bg-blue-50 rounded-lg p-5 transition"
                                >

                                    <p className="font-semibold text-slate-800">
                                        Manage Users
                                    </p>

                                    <p className="text-sm text-slate-500 mt-1">
                                        View and manage registered users.
                                    </p>

                                </Link>


                                <Link
                                    to="/admin/rentals"
                                    className="border border-slate-200 hover:border-green-400 hover:bg-green-50 rounded-lg p-5 transition"
                                >

                                    <p className="font-semibold text-slate-800">
                                        Manage Rentals
                                    </p>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Review and manage rental requests.
                                    </p>

                                </Link>

                            </div>

                        </div>

                    </>

                )}

            </div>

        </DashboardLayout>

    );

}