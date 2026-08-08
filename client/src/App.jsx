import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import AdminDashboard from "./pages/admin/Dashboard";
import AdminVehicles from "./pages/admin/Vehicles";
import AdminRentals from "./pages/admin/Rentals";
import Users from "./pages/admin/Users";
import ManagerDashboard from "./pages/manager/Dashboard";
import CustomerDashboard from "./pages/customer/Dashboard";
import RentalRequests from "./pages/manager/RentalRequests";
import MyRentals from "./pages/customer/MyRentals";
import Vehicles from "./pages/customer/Vehicles";
import VehicleDetails from "./pages/customer/VehicleDetails";
import ManagerVehicles from "./pages/manager/Vehicles";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <Routes>

            {/* Default */}
            <Route
                path="/"
                element={<Navigate to="/login" replace />}
            />

            {/* Authentication */}
            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />


            {/* ========================= */}
            {/* CUSTOMER VEHICLES */}
            {/* ========================= */}

            <Route
                path="/vehicles"
                element={
                    <ProtectedRoute>
                        <Vehicles />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/vehicles/:id"
                element={
                    <ProtectedRoute>
                        <VehicleDetails />
                    </ProtectedRoute>
                }
            />


            {/* ========================= */}
            {/* CUSTOMER RENTALS */}
            {/* ========================= */}

            <Route
                path="/my-rentals"
                element={
                    <ProtectedRoute>
                        <MyRentals />
                    </ProtectedRoute>
                }
            />


            {/* ========================= */}
            {/* ADMIN */}
            {/* ========================= */}

            <Route
                path="/admin/dashboard"
                element={
                    <ProtectedRoute>
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
    path="/admin/rentals"
    element={
        <ProtectedRoute>
            <AdminRentals />
        </ProtectedRoute>
    }
/>
            <Route
    path="/admin/users"
    element={
        <ProtectedRoute>
            <Users />
        </ProtectedRoute>

    }
/>
<Route
    path="/admin/vehicles"
    element={<AdminVehicles />}
/>


            {/* ========================= */}
            {/* VEHICLE MANAGER */}
            {/* ========================= */}

            <Route
                path="/manager/dashboard"
                element={
                    <ProtectedRoute>
                        <ManagerDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
    path="/manager/rentals"
    element={
        <ProtectedRoute>
            <RentalRequests />
        </ProtectedRoute>
    }
/>
<Route
    path="/manager/vehicles"
    element={
        <ProtectedRoute>
            <ManagerVehicles />
        </ProtectedRoute>
    }
/>
<Route
    path="/manager/dashboard"
    element={
        <ProtectedRoute>
            <ManagerDashboard />
        </ProtectedRoute>
    }
/>


            {/* ========================= */}
            {/* CUSTOMER DASHBOARD */}
            {/* ========================= */}

            <Route
                path="/customer/dashboard"
                element={
                    <ProtectedRoute>
                        <CustomerDashboard />
                    </ProtectedRoute>
                }
            />


            {/* ========================= */}
            {/* UNKNOWN URL */}
            {/* ========================= */}

            <Route
                path="*"
                element={<Navigate to="/login" replace />}
            />

        </Routes>
    );
}

export default App;