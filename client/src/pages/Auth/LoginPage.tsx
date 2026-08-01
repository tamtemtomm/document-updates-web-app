import { useState } from "react";
import type { SyntheticEvent } from "react";
// import { useNavigate } from "react-router-dom";

const Login = () => {
  const [nip, setNip] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          nip,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login Failed");
      }

      console.log("Login Successful");

      window.location.href = "/";
    } catch (error) {
      console.error("Login error", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#E5E5E5] ">
      {/* Navbar */}
      <nav className="navbar flex justify-center bg-[#D9D9D9] shadow-sm px-6">
        <h1 className="flex font-inter text-center text-3xl font-bold text-black">
          Document System
        </h1>
      </nav>
      {/* Main Section */}
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-6">
        {" "}
        <section className="flex w-full flex-col items-center justify-center gap-2 text-center">
          {" "}
          <h2 className="text-5xl font-bold text-black"> Login </h2>{" "}
          <form
            onSubmit={handleLogin}
            className="flex w-[40%] flex-col items-center"
          >
            {/* NIP */}
            <div className="mt-8 flex w-full flex-col items-start gap-2">
              <label htmlFor="nip" className="text-xl text-black">
                NIP
              </label>
              <input
                id="nip"
                className="input h-12 w-full rounded-lg border border-black !bg-white !text-black placeholder:text-gray-500"
                style={{
                  backgroundColor: "white",
                  color: "black",
                }}
                type="text"
                placeholder="000001"
                value={nip}
                onChange={(e) => setNip(e.target.value)}
                required
              />
            </div>
            {/* Password */}
            <div className="mt-8 flex w-full flex-col items-start gap-2">
              <label htmlFor="password" className="text-xl text-black">
                Password
              </label>
              <input
                id="password"
                className="input input-ghost h-12 w-full rounded-lg border border-black bg-white text-black"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {/* Login Button */}

            <button
              type="submit"
              className="btn btn-primary mt-8 bg-black text-white hover:bg-gray-800"
            >
              Login
            </button>
          </form>
        </section>
      </main>
    </div>
  );
};

export default Login;
