import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";

export default function Vehicles() {

    const [vehicles, setVehicles] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [editingVehicle, setEditingVehicle] = useState(null);

    const [processing, setProcessing] = useState(false);


    const [form, setForm] = useState({

        name: "",
        brand: "",
        model: "",
        year: "",
        category: "",
        transmission: "",
        fuelType: "",
        dailyPrice: "",
        description: "",
        image: null

    });


    // =========================
    // FETCH VEHICLES
    // =========================

    const fetchVehicles = async () => {

        try {

            setLoading(true);

            const response =
                await api.get("/vehicles");

            setVehicles(
                response.data.vehicles || []
            );

            setError("");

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


    useEffect(() => {

        fetchVehicles();

    }, []);


    // =========================
    // FORM CHANGE
    // =========================

    const handleChange = (e) => {

        const { name, value, files } = e.target;

        setForm({

            ...form,

            [name]:
                files
                    ? files[0]
                    : value

        });

    };


    // =========================
    // OPEN ADD FORM
    // =========================

    const openAddForm = () => {

        setEditingVehicle(null);

        setForm({

            name: "",
            brand: "",
            model: "",
            year: "",
            category: "",
            transmission: "",
            fuelType: "",
            dailyPrice: "",
            description: "",
            image: null

        });

        setShowForm(true);

    };


    // =========================
    // OPEN EDIT FORM
    // =========================

    const openEditForm = (vehicle) => {

        setEditingVehicle(vehicle);

        setForm({

            name: vehicle.name || "",
            brand: vehicle.brand || "",
            model: vehicle.model || "",
            year: vehicle.year || "",
            category: vehicle.category || "",
            transmission:
                vehicle.transmission || "",
            fuelType:
                vehicle.fuelType || "",
            dailyPrice:
                vehicle.dailyPrice || "",
            description:
                vehicle.description || "",
            image: null

        });

        setShowForm(true);

    };


    // =========================
    // SUBMIT FORM
    // =========================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setProcessing(true);

            const formData =
                new FormData();


            formData.append(
                "name",
                form.name
            );

            formData.append(
                "brand",
                form.brand
            );

            formData.append(
                "model",
                form.model
            );

            formData.append(
                "year",
                form.year
            );

            formData.append(
                "category",
                form.category
            );

            formData.append(
                "transmission",
                form.transmission
            );

            formData.append(
                "fuelType",
                form.fuelType
            );

            formData.append(
                "dailyPrice",
                form.dailyPrice
            );

            formData.append(
                "description",
                form.description
            );


            if (form.image) {

                formData.append(
                    "image",
                    form.image
                );

            }


            if (editingVehicle) {

                await api.put(

                    `/vehicles/${editingVehicle.id}`,

                    formData,

                    {
                        headers: {
                            "Content-Type":
                                "multipart/form-data"
                        }
                    }

                );

            } else {

                await api.post(

                    "/vehicles",

                    formData,

                    {
                        headers: {
                            "Content-Type":
                                "multipart/form-data"
                        }
                    }

                );

            }


            setShowForm(false);

            setEditingVehicle(null);

            await fetchVehicles();


        } catch (err) {

            console.error(err);

            alert(

                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to save vehicle."

            );

        } finally {

            setProcessing(false);

        }

    };


    // =========================
    // DELETE VEHICLE
    // =========================

    const deleteVehicle = async (id) => {

        const confirmed =
            window.confirm(
                "Are you sure you want to delete this vehicle?"
            );


        if (!confirmed) {

            return;

        }


        try {

            setProcessing(true);

            await api.delete(
                `/vehicles/${id}`
            );

            await fetchVehicles();


        } catch (err) {

            console.error(err);

            alert(

                err.response?.data?.message ||
                err.response?.data?.error ||
                "Failed to delete vehicle."

            );

        } finally {

            setProcessing(false);

        }

    };


    // =========================
    // IMAGE URL
    // =========================

    const getImageUrl = (image) => {

        if (!image) {

            return null;

        }

        return `http://localhost:5000/uploads/${image}`;

    };


    return (

        <DashboardLayout>

            <div>

                {/* ========================= */}
                {/* HEADER */}
                {/* ========================= */}

                <div className="flex justify-between items-center mb-8">

                    <div>

                        <h1 className="text-3xl font-bold text-slate-800">
                            My Vehicles
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Manage your vehicles and rental availability.
                        </p>

                    </div>


                    <button
                        onClick={openAddForm}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition"
                    >
                        + Add Vehicle
                    </button>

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

                    <div className="bg-white border rounded-xl p-10 text-center">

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

                        <div className="bg-white border rounded-xl p-10 text-center">

                            <h2 className="text-xl font-semibold text-slate-700">
                                No Vehicles
                            </h2>

                            <p className="text-slate-500 mt-2">
                                You have not added any vehicles yet.
                            </p>

                            <button
                                onClick={openAddForm}
                                className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                            >
                                Add Your First Vehicle
                            </button>

                        </div>

                    )}


                {/* ========================= */}
                {/* VEHICLE GRID */}
                {/* ========================= */}

                {!loading &&
                    vehicles.length > 0 && (

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                            {vehicles.map((vehicle) => (

                                <div
                                    key={vehicle.id}
                                    className="bg-white rounded-xl border shadow-sm overflow-hidden"
                                >

                                    {/* IMAGE */}

                                    <div className="h-52 bg-slate-100">

                                        {vehicle.image ? (

                                            <img
                                                src={getImageUrl(
                                                    vehicle.image
                                                )}
                                                alt={vehicle.name}
                                                className="w-full h-full object-cover"
                                            />

                                        ) : (

                                            <div className="w-full h-full flex items-center justify-center text-slate-400">
                                                No Image
                                            </div>

                                        )}

                                    </div>


                                    {/* CONTENT */}

                                    <div className="p-5">

                                        <div className="flex justify-between items-start">

                                            <div>

                                                <h2 className="text-xl font-bold text-slate-800">
                                                    {vehicle.name}
                                                </h2>

                                                <p className="text-sm text-slate-500 mt-1">
                                                    {vehicle.brand} • {vehicle.model}
                                                </p>

                                            </div>


                                            <span
                                                className={`px-2 py-1 rounded-full text-xs font-semibold ${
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


                                        {/* INFO */}

                                        <div className="grid grid-cols-2 gap-3 mt-5 text-sm">

                                            <div>

                                                <p className="text-slate-400">
                                                    Category
                                                </p>

                                                <p className="font-medium text-slate-700">
                                                    {vehicle.category}
                                                </p>

                                            </div>


                                            <div>

                                                <p className="text-slate-400">
                                                    Year
                                                </p>

                                                <p className="font-medium text-slate-700">
                                                    {vehicle.year}
                                                </p>

                                            </div>


                                            <div>

                                                <p className="text-slate-400">
                                                    Fuel
                                                </p>

                                                <p className="font-medium text-slate-700">
                                                    {vehicle.fuelType}
                                                </p>

                                            </div>


                                            <div>

                                                <p className="text-slate-400">
                                                    Transmission
                                                </p>

                                                <p className="font-medium text-slate-700">
                                                    {vehicle.transmission}
                                                </p>

                                            </div>

                                        </div>


                                        {/* PRICE */}

                                        <div className="mt-5">

                                            <span className="text-xl font-bold text-blue-600">
                                                Rs. {vehicle.dailyPrice}
                                            </span>

                                            <span className="text-sm text-slate-500">
                                                /day
                                            </span>

                                        </div>


                                        {/* ACTIONS */}

                                        <div className="flex gap-3 mt-5">

                                            <button
                                                onClick={() =>
                                                    openEditForm(vehicle)
                                                }
                                                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium"
                                            >
                                                Edit
                                            </button>


                                            <button
                                                onClick={() =>
                                                    deleteVehicle(
                                                        vehicle.id
                                                    )
                                                }
                                                disabled={processing}
                                                className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white py-2 rounded-lg text-sm font-medium"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}


                {/* ========================= */}
                {/* ADD / EDIT MODAL */}
                {/* ========================= */}

                {showForm && (

                    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

                        <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">

                            {/* MODAL HEADER */}

                            <div className="p-6 border-b flex justify-between items-center">

                                <div>

                                    <h2 className="text-2xl font-bold text-slate-800">

                                        {editingVehicle
                                            ? "Edit Vehicle"
                                            : "Add Vehicle"}

                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">
                                        Enter vehicle information below.
                                    </p>

                                </div>


                                <button
                                    onClick={() =>
                                        setShowForm(false)
                                    }
                                    className="text-slate-400 hover:text-slate-700 text-2xl"
                                >
                                    ×
                                </button>

                            </div>


                            {/* FORM */}

                            <form
                                onSubmit={handleSubmit}
                                className="p-6"
                            >

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">


                                    {/* NAME */}

                                    <div>

                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Vehicle Name
                                        </label>

                                        <input
                                            type="text"
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg px-3 py-2"
                                            placeholder="Toyota Corolla"
                                        />

                                    </div>


                                    {/* BRAND */}

                                    <div>

                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Brand
                                        </label>

                                        <input
                                            type="text"
                                            name="brand"
                                            value={form.brand}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg px-3 py-2"
                                            placeholder="Toyota"
                                        />

                                    </div>


                                    {/* MODEL */}

                                    <div>

                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Model
                                        </label>

                                        <input
                                            type="text"
                                            name="model"
                                            value={form.model}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg px-3 py-2"
                                            placeholder="Corolla"
                                        />

                                    </div>


                                    {/* YEAR */}

                                    <div>

                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Year
                                        </label>

                                        <input
                                            type="number"
                                            name="year"
                                            value={form.year}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg px-3 py-2"
                                            placeholder="2024"
                                        />

                                    </div>


                                    {/* CATEGORY */}

                                    <div>

                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Category
                                        </label>

                                        <select
                                            name="category"
                                            value={form.category}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg px-3 py-2"
                                        >

                                            <option value="">
                                                Select Category
                                            </option>

                                            <option value="Sedan">
                                                Sedan
                                            </option>

                                            <option value="SUV">
                                                SUV
                                            </option>

                                            <option value="Hatchback">
                                                Hatchback
                                            </option>

                                            <option value="Luxury">
                                                Luxury
                                            </option>

                                            <option value="Van">
                                                Van
                                            </option>

                                        </select>

                                    </div>


                                    {/* TRANSMISSION */}

                                    <div>

                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Transmission
                                        </label>

                                        <select
                                            name="transmission"
                                            value={form.transmission}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg px-3 py-2"
                                        >

                                            <option value="">
                                                Select Transmission
                                            </option>

                                            <option value="Automatic">
                                                Automatic
                                            </option>

                                            <option value="Manual">
                                                Manual
                                            </option>

                                        </select>

                                    </div>


                                    {/* FUEL */}

                                    <div>

                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Fuel Type
                                        </label>

                                        <select
                                            name="fuelType"
                                            value={form.fuelType}
                                            onChange={handleChange}
                                            required
                                            className="w-full border rounded-lg px-3 py-2"
                                        >

                                            <option value="">
                                                Select Fuel
                                            </option>

                                            <option value="Petrol">
                                                Petrol
                                            </option>

                                            <option value="Diesel">
                                                Diesel
                                            </option>

                                            <option value="Hybrid">
                                                Hybrid
                                            </option>

                                            <option value="Electric">
                                                Electric
                                            </option>

                                        </select>

                                    </div>


                                    {/* PRICE */}

                                    <div>

                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Daily Price
                                        </label>

                                        <input
                                            type="number"
                                            name="dailyPrice"
                                            value={form.dailyPrice}
                                            onChange={handleChange}
                                            required
                                            min="0"
                                            className="w-full border rounded-lg px-3 py-2"
                                            placeholder="5000"
                                        />

                                    </div>


                                    {/* IMAGE */}

                                    <div className="md:col-span-2">

                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Vehicle Image
                                        </label>

                                        <input
                                            type="file"
                                            name="image"
                                            accept="image/*"
                                            onChange={handleChange}
                                            className="w-full border rounded-lg px-3 py-2"
                                        />

                                        {editingVehicle?.image && (

                                            <p className="text-xs text-slate-500 mt-2">
                                                Leave empty to keep the current image.
                                            </p>

                                        )}

                                    </div>


                                    {/* DESCRIPTION */}

                                    <div className="md:col-span-2">

                                        <label className="block text-sm font-medium text-slate-700 mb-1">
                                            Description
                                        </label>

                                        <textarea
                                            name="description"
                                            value={form.description}
                                            onChange={handleChange}
                                            rows="4"
                                            className="w-full border rounded-lg px-3 py-2"
                                            placeholder="Comfortable family car..."
                                        />

                                    </div>

                                </div>


                                {/* BUTTONS */}

                                <div className="flex justify-end gap-3 mt-6">

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowForm(false)
                                        }
                                        className="px-5 py-2 border rounded-lg text-slate-600 hover:bg-slate-50"
                                    >
                                        Cancel
                                    </button>


                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="px-5 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white rounded-lg font-medium"
                                    >

                                        {processing
                                            ? "Saving..."
                                            : editingVehicle
                                                ? "Update Vehicle"
                                                : "Add Vehicle"}

                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                )}

            </div>

        </DashboardLayout>

    );

}