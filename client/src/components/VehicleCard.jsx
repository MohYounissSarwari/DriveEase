import { Link } from "react-router-dom";

export default function VehicleCard({ vehicle }) {

    return (

        <div className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition">

            {/* Image */}
            <div className="h-52 bg-slate-100">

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

                {/* Shown when image is missing or cannot be loaded */}
                <div
                    className={`w-full h-full items-center justify-center text-slate-400 ${
                        vehicle.image ? "hidden" : "flex"
                    }`}
                >
                    No Image
                </div>

            </div>


            {/* Vehicle Information */}
            <div className="p-5">

                {/* Name and Availability */}
                <div className="flex justify-between items-start gap-3">

                    <div>

                        <h3 className="text-lg font-bold text-slate-800">
                            {vehicle.name}
                        </h3>

                        <p className="text-sm text-slate-500">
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


                {/* Vehicle Details */}
                <div className="grid grid-cols-2 gap-2 mt-4 text-sm text-slate-600">

                    <p>
                        <span className="font-medium">
                            Category:
                        </span>{" "}
                        {vehicle.category}
                    </p>


                    <p>
                        <span className="font-medium">
                            Fuel:
                        </span>{" "}
                        {vehicle.fuelType}
                    </p>


                    <p>
                        <span className="font-medium">
                            Transmission:
                        </span>{" "}
                        {vehicle.transmission}
                    </p>


                    <p>
                        <span className="font-medium">
                            Year:
                        </span>{" "}
                        {vehicle.year}
                    </p>

                </div>


                {/* Price and Details Button */}
                <div className="flex items-center justify-between mt-5">

                    <div>

                        <span className="text-xl font-bold text-blue-600">
                            Rs. {vehicle.dailyPrice}
                        </span>

                        <span className="text-sm text-slate-500">
                            /day
                        </span>

                    </div>


                    <Link
                        to={`/vehicles/${vehicle.id}`}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                    >
                        View Details
                    </Link>

                </div>

            </div>

        </div>

    );

}