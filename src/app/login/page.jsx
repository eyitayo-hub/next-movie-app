"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("18");
  const [mail, setMail] = useState("");
  // useEffect(() => {
  //   const user = localStorage.getItem("user");
  //   if (user) {
  //     router.push("/app");
  //   }
  // }, [router]);
  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem(
      "user",
      JSON.stringify({ username, password, age, mail })
    );
    router.push("/app");
  };
  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://wallpapers.com/images/hd/netflix-background-gs7hjuwvv2g0e9fj.jpg)",
      }}
    >
      <div className="lg-text-7xl flex flex-col items-center justify-center text-red-600 text-base md:text-xl font-bold font-serif">
        <p>ENTERTAINMENT CONCERN US</p>
      </div>
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg w-full max-w-sm">
        <div className="">
          <h1 className="flex justify-center text-4xl text-red-600 font-extrabold">
            NOTFLIX
          </h1>

          <p className="flex justify-center">ENTERTAINMENT CONCERN US</p>
        </div>
        <form onSubmit={handleLogin} className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border border-gray-300 p-2 rounded text-black placeholder-black"
          />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 p-2 rounded  text-black placeholder-black"
          />
          <input
            type="number"
            placeholder="AGE"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="border border-gray-300 p-2 rounded  text-black placeholder-black"
          />
          <input
            type="Mail"
            placeholder="E-mail"
            value={mail}
            onChange={(e) => setMail(e.target.value)}
            className="border border-gray-300 p-2 rounded  text-black placeholder-black"
          />
          <button
            type="submit"
            className="bg-sky-500 text-wHite py-2 rounded  text-black placeholder-black hover:bg-sky-600 transition"
          >
            SIGN IN
          </button>
          <div className="flex justify-center font-bold">
            <p>POWERED BY SATORUTY</p>
          </div>
        </form>
          <div className="fixed bottom-4 left-0 right-0 underline flex justify-center">
                      <Link
                        href="/faq"
                      >
                        FAQ
                      </Link>
        </div>
      </div>
    </div>
  );
}
