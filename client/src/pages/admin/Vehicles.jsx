import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

export default function Vehicles() {

    const [vehicles, setVehicles] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [deletingId, setDeletingId] = useState(null);


    // =========================
    // FETCH VEHICLES
    // =========================

    const fetchVehicles = async () => {

        try {

            setLoading(true);

            const response =
                await api.get("/vehicles?limit=100");

            setVehicles(
                response.data.vehicles || []
            );

            setError("");

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to load vehicles."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchVehicles();

    }, []);


    // =========================
    // DELETE VEHICLE
    // =========================

    const deleteVehicle = async (
        id,
        name
    ) => {

        const confirmed =
            window.confirm(
                `Are you sure you want to delete ${name}?`
            );


        if (!confirmed) {

            return;

        }


        try {

            setDeletingId(id);

            await api.delete(
                `/vehicles/admin/${id}`
            );


            setVehicles(
                currentVehicles =>
                    currentVehicles.filter(
                        vehicle =>
                            vehicle.id !== id
                    )
            );


        } catch (err) {

            console.error(err);

            alert(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to delete vehicle."
            );

        } finally {

            setDeletingId(null);

        }

    };


    // =========================
    // AVAILABILITY STYLE
    // =========================

    const getAvailabilityStyle =
        (availability) => {

            if (availability) {

                return "bg-green-100 text-green-700";

            }

            return "bg-red-100 text-red-700";

        };


    return (

        <DashboardLayout>

            <div>

                {/* ========================= */}
                {/* HEADER */}
                {/* ========================= */}

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-slate-800">

                        Vehicles

                    </h1>


                    <p className="mt-2 text-slate-500">

                        Manage all vehicles in the system.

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

                            Loading vehicles...

                        </p>

                    </div>

                )}


                {/* ========================= */}
                {/* EMPTY */}
                {/* ========================= */}

                {!loading &&
                    vehicles.length === 0 &&
                    !error && (

                        <div className="bg-white rounded-xl border shadow-sm p-10 text-center">

                            <h2 className="text-xl font-semibold text-slate-700">

                                No Vehicles Found

                            </h2>


                            <p className="text-slate-500 mt-2">

                                There are currently no vehicles.

                            </p>

                        </div>

                    )}


                {/* ========================= */}
                {/* TABLE */}
                {/* ========================= */}

                {!loading &&
                    vehicles.length > 0 && (

                        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">

                            <div className="px-6 py-5 border-b bg-slate-50">

                                <h2 className="text-lg font-semibold text-slate-800">

                                    All Vehicles

                                </h2>


                                <p className="text-sm text-slate-500 mt-1">

                                    Total vehicles:{" "}

                                    {vehicles.length}

                                </p>

                            </div>


                            <div className="overflow-x-auto">

                                <table className="w-full">

                                    <thead className="border-b">

                                        <tr>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Vehicle
                                            </th>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Brand
                                            </th>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Category
                                            </th>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Daily Price
                                            </th>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Availability
                                            </th>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Manager ID
                                            </th>

                                            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-600">
                                                Action
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody className="divide-y">

                                        {vehicles.map(
                                            (vehicle) => (

                                                <tr
                                                    key={
                                                        vehicle.id
                                                    }
                                                    className="hover:bg-slate-50"
                                                >

                                                    {/* VEHICLE */}

                                                    <td className="px-6 py-5">

                                                        <p className="font-semibold text-slate-800">

                                                            {vehicle.name}

                                                        </p>


                                                        <p className="text-sm text-slate-500">

                                                            {vehicle.model}

                                                        </p>

                                                    </td>


                                                    {/* BRAND */}

                                                    <td className="px-6 py-5 text-slate-600">

                                                        {vehicle.brand}

                                                    </td>


                                                    {/* CATEGORY */}

                                                    <td className="px-6 py-5 text-slate-600">

                                                        {vehicle.category}

                                                    </td>


                                                    {/* PRICE */}

                                                    <td className="px-6 py-5 text-slate-600">

                                                        {vehicle.dailyPrice}

                                                    </td>


                                                    {/* AVAILABILITY */}

                                                    <td className="px-6 py-5">

                                                        <span
                                                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getAvailabilityStyle(
                                                                vehicle.availability
                                                            )}`}
                                                        >

                                                            {vehicle.availability
                                                                ? "Available"
                                                                : "Unavailable"}

                                                        </span>

                                                    </td>


                                                    {/* MANAGER */}

                                                    <td className="px-6 py-5 text-slate-600">

                                                        #{vehicle.managerId}

                                                    </td>


                                                    {/* ACTION */}

                                                    <td className="px-6 py-5">

                                                        <button
                                                            onClick={() =>
                                                                deleteVehicle(
                                                                    vehicle.id,
                                                                    vehicle.name
                                                                )
                                                            }
                                                            disabled={
                                                                deletingId ===
                                                                vehicle.id
                                                            }
                                                            className="bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                                                        >

                                                            {deletingId ===
                                                            vehicle.id
                                                                ? "Deleting..."
                                                                : "Delete"}

                                                        </button>

                                                    </td>

                                                </tr>

                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    )}

            </div>

        </DashboardLayout>

    );

}