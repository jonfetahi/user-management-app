import { useNavigate } from "react-router-dom";

function HomePage() {
    const navigate = useNavigate();

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-400 to-purple-600 text-white p-5">
            <h1 className="text-5xl font-bold mb-4">Hi, Welcome to the App!</h1>
            <p className="text-xl mb-6 text-center max-w-xl">
                Ready to get started? Click on the button below to get started.
            </p>
            <div className="flex gap-4">
                <button
                    onClick={() => navigate('/users')}
                    className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
                >
                    Go to Users
                </button>

            </div>
        </div>
    );
}

export default HomePage;