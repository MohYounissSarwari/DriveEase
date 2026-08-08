import { useAuth } from "../context/AuthContext";

export default function Navbar() {

    const { token } = useAuth();

    let user = null;

    if (token) {
        try {
            user = JSON.parse(atob(token.split(".")[1]));
        } catch {
            user = null;
        }
    }

    const role = user?.role || "User";

    return (
        <header className="h-20 bg-white border-b flex items-center justify-between px-8">

            <div>
                <h2 className="text-xl font-semibold text-slate-800">
                    Dashboard
                </h2>

                <p className="text-sm text-slate-500">
                    Welcome back to DriveEase
                </p>
            </div>

            <div className="flex items-center gap-4">

                <div className="text-right">

                    <p className="font-semibold text-slate-800">
                        {role}
                    </p>

                    <p className="text-sm text-slate-500">
                        {user?.id ? `User ID: ${user.id}` : ""}
                    </p>

                </div>

                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    {role.charAt(0)}
                </div>

            </div>

        </header>
    );
}