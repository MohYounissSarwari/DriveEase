import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import VehicleCard from "../../components/VehicleCard";
import api from "../../services/api";

export default function Vehicle() {

    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("default");

    useEffect(() => {

        const fetchVehicles = async () => {

            try {

               const response = await api.get("/vehicles");

setVehicles(
    Array.isArray(response.data)
        ? response.data
        : response.data.vehicles || []
);

            } catch (err) {

                console.error(err);

                setError(
                    err.response?.data?.message ||
                    "Failed to load vehicles."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchVehicles();

    }, []);

    const categories = [
        "All",
        ...new Set(
            vehicles
                .map(vehicle => vehicle.category)
                .filter(Boolean)
        )
    ];

    let filteredVehicles = vehicles.filter((vehicle) => {

        const searchText = search.toLowerCase();

        const matchesSearch =
            vehicle.name?.toLowerCase().includes(searchText) ||
            vehicle.brand?.toLowerCase().includes(searchText) ||
            vehicle.model?.toLowerCase().includes(searchText);

        const matchesCategory =
            category === "All" ||
            vehicle.category === category;

        return matchesSearch && matchesCategory;

    });

    if (sort === "low") {

        filteredVehicles.sort(
            (a, b) => a.dailyPrice - b.dailyPrice
        );

    }

    if (sort === "high") {

        filteredVehicles.sort(
            (a, b) => b.dailyPrice - a.dailyPrice
        );

    }

    return (

        <DashboardLayout>

            <div>

                <div className="mb-8">

                    <h1 className="text-3xl font-bold text-slate-800">
                        Browse Vehicles
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Find the perfect vehicle for your journey.
                    </p>

                </div>

                {/* Filters */}

                <div className="bg-white rounded-xl border shadow-sm p-5 mb-8">

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                        <input
                            type="text"
                            placeholder="Search by name, brand or model..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        >

                            {categories.map((item) => (

                                <option
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </option>

                            ))}

                        </select>

                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        >

                            <option value="default">
                                Sort by Price
                            </option>

                            <option value="low">
                                Price: Low to High
                            </option>

                            <option value="high">
                                Price: High to Low
                            </option>

                        </select>

                    </div>

                </div>

                {/* Loading */}

                {loading && (

                    <p className="text-center text-slate-500 py-10">
                        Loading vehicles...
                    </p>

                )}

                {/* Error */}

                {error && (

                    <p className="text-center text-red-500 py-10">
                        {error}
                    </p>

                )}

                {/* No Vehicles */}

                {!loading &&
                    !error &&
                    filteredVehicles.length === 0 && (

                    <div className="bg-white border rounded-xl p-10 text-center">

                        <h2 className="text-xl font-semibold text-slate-700">
                            No vehicles found
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Try changing your search or filter.
                        </p>

                    </div>

                )}

                {/* Vehicle Cards */}

                {!loading &&
                    !error &&
                    filteredVehicles.length > 0 && (

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {filteredVehicles.map((vehicle) => (

                            <VehicleCard
                                key={vehicle.id}
                                vehicle={vehicle}
                            />

                        ))}

                    </div>

                )}

            </div>

        </DashboardLayout>

    );

}