import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    // cek ada token apa ga
    const token = localStorage.getItem("token");
    if (!token) {
      // buar kalo redirect balik ke login
      navigate("/");
    }
  }, [navigate]);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">Welcome to Dashboard</h1>
      <p>API dari Postman Bisa</p>

      <button
        onClick={() => {
          localStorage.removeItem("token"); // hapus token login
          navigate("/"); // balik ke login
        }}
        className="mt-4 bg-black-500 text-white px-4 py-2 rounded"
      >
        Logout
      </button>
    </div>
  );
}
