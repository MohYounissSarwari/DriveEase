import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        password: "",
        role: "Customer"
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post("/register", form);

            setSuccess("Registration successful!");

            setError("");

            setTimeout(() => {

                navigate("/login");

            }, 1500);

        } catch (err) {

            setSuccess("");

            setError(
                err.response?.data?.message ||
                "Registration failed."
            );

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-100">

            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

                <h1 className="text-3xl font-bold text-center mb-6">
                    Create Account
                </h1>

                {error &&
                    <p className="text-red-500 mb-3">{error}</p>
                }

                {success &&
                    <p className="text-green-600 mb-3">{success}</p>
                }

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name"
                        value={form.fullName}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                        required
                    />

                    <button
                        className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg"
                    >
                        Register
                    </button>

                </form>

                <p className="text-center mt-5">

                    Already have an account?{" "}

                    <Link
                        to="/login"
                        className="text-blue-600"
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>

    );

}