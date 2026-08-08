import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {

    const { token, logout } = useAuth();

    let user = null;

    if (token) {

        try {

            user = JSON.parse(
                atob(token.split(".")[1])
            );

        } catch {

            user = null;

        }

    }

    const role = user?.role;

    const links = [];


    // =========================
    // ADMIN
    // =========================

    if (role === "Admin") {

        links.push(

            {
                name: "Dashboard",
                path: "/admin/dashboard"
            },

            {
                name: "Users",
                path: "/admin/users"
            },

            {
                name: "Rental Requests",
                path: "/admin/rentals"
            },

            {
    name: "Vehicles",
    path: "/admin/vehicles"
}

        );

    }


    // =========================
    // VEHICLE MANAGER
    // =========================

    if (role === "Vehicle Manager") {

        links.push(

            {
                name: "Dashboard",
                path: "/manager/dashboard"
            },

            {
                name: "My Vehicles",
                path: "/manager/vehicles"
            },

            {
                name: "Rental Requests",
                path: "/manager/rentals"
            }

        );

    }


    // =========================
    // CUSTOMER
    // =========================

    if (role === "Customer") {

        links.push(

            {
                name: "Dashboard",
                path: "/customer/dashboard"
            },

            {
                name: "Browse Vehicles",
                path: "/vehicles"
            },

            {
                name: "My Rentals",
                path: "/my-rentals"
            }

        );

    }


    return (

        <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">


            {/* Logo */}

            <div className="p-6 border-b border-slate-700">

                <h1 className="text-2xl font-bold">
                    DriveEase
                </h1>

                <p className="text-sm text-slate-400 mt-1">
                    Vehicle Rental System
                </p>

            </div>


            {/* Navigation */}

            <nav className="flex-1 p-4 space-y-2">

                {links.map((link) => (

                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                            `block px-4 py-3 rounded-lg transition ${
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-300 hover:bg-slate-800"
                            }`
                        }
                    >
                        {link.name}
                    </NavLink>

                ))}

            </nav>


            {/* Logout */}

            <div className="p-4 border-t border-slate-700">

                <button
                    onClick={logout}
                    className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-lg"
                >
                    Logout
                </button>

            </div>

        </aside>

    );

}