import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("https://sport-reservation-api-bootcamp.do.dibimbing.id/api/v1/login", {
        method: "POST",
        headers: { 
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await res.json();
      console.log("API Response:", data);

      if (res.ok) {
        // simpan token ke localStorage
        localStorage.setItem("token", data.token);

        // redirect ke dashboard
        navigate("/home");
      } else {
        alert("Login gagal: " + (data.message || "Cek kembali email/password"));
      }
    } catch (err) {
      console.error("Error saat login:", err);
      alert("Terjadi kesalahan saat login.");
    }
  };

  return (
    <>
    <div className="flex flex-row items-center justify-center h-[100vh] gap-20">
    
    <div>
      <img src="/img/run.jpg" width="320px"/>
    </div>
    <div>
      <form
        onSubmit={handleLogin}
      >
        <h2 className="text-4xl font-bold mb-4">Login</h2>
        <p className="text-gray-500 text-[14px] mb-6">Login with a registered account</p>
        
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-400 rounded text-[12px] text-gray-500"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-400 rounded text-[12px] text-gray-500"
        />
        <button
          type="submit"
          className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 font-semibold"
        >
          Login
        </button>
        <p className="text-[14px] text-gray-400 mt-4">Don’t have an account?  
       <a className="text-black hover:text-red-600 mt-4" href="./Register.jsx"> Register</a> </p>
      </form>
      </div>
      </div>
      </>
  );
}