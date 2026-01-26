import React, { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";

const Login = () => {
  const [form, setForm] = useState({ email: "", pass: "" });
  const [errors, setErrors] = useState({});
  const [animData, setAnimData] = useState(null);
  const [errMsg, setErrMsg] = useState("");

  const boxRef = useRef(null);
  const target = useRef({ rx: 0, ry: 0 });
  const current = useRef({ rx: 0, ry: 0 });
  const rafId = useRef(null);

  useEffect(() => {
    setErrMsg("");
    setAnimData(null);

    fetch("/parrot.json")
      .then(async (res) => {
        const text = await res.text();
        if (!res.ok) {
          setErrMsg(`Fetch failed: ${res.status} (parrot.json not found?)`);
          return;
        }
        try {
          setAnimData(JSON.parse(text));
        } catch {
          setErrMsg("JSON parse error: parrot.json sahi nahi hai.");
        }
      })
      .catch(() => setErrMsg("Network error / dev server issue."));
  }, []);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;

    const stiffness = 0.14;
    const animate = () => {
      const dx = target.current.rx - current.current.rx;
      const dy = target.current.ry - current.current.ry;

      current.current.rx += dx * stiffness;
      current.current.ry += dy * stiffness;

      el.style.transform = `perspective(1200px) rotateX(${current.current.rx}deg) rotateY(${current.current.ry}deg)`;
      rafId.current = requestAnimationFrame(animate);
    };
    rafId.current = requestAnimationFrame(animate);

    const move = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      target.current = {
        rx: Number((-y * 10).toFixed(2)),
        ry: Number((x * 12).toFixed(2)),
      };
    };

    const reset = () => (target.current = { rx: 0, ry: 0 });
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", reset);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", reset);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    const key = e.target.name;
    if (errors[key]) setErrors((p) => ({ ...p, [key]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let ok = true;
    const next = {};

    if (form.email.trim() === "") {
      next.email = "Email is required";
      ok = false;
    } else if (!(form.email.includes("@") && form.email.includes(".com"))) {
      next.email = "Enter a valid email";
      ok = false;
    }

    if (form.pass.trim() === "") {
      next.pass = "Password is required";
      ok = false;
    }

    setErrors(next);
    if (!ok) return;

    // basic localStorage login check (you can replace later with API)
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const found = users.find((u) => u.email === form.email && u.pass === form.pass);

    if (!found) {
      setErrors({ email: "", pass: "Invalid email or password" });
      alert("Invalid email or password");
      return;
    }

    alert("Login success");
    setForm({ email: "", pass: "" });
    setErrors({});
  };

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden relative px-4">
      <style>{`
        html, body { height: 100%; margin: 0; overflow: hidden; }
        .glassCard{
          background: rgba(255,255,255,0.14);
          border: 1px solid rgba(255,255,255,0.22);
          backdrop-filter: blur(26px);
          -webkit-backdrop-filter: blur(26px);
          box-shadow: 0 55px 160px rgba(0,0,0,0.60);
        }
        .floatShadow{
          width: 68%;
          height: 60px;
          background: rgba(0,0,0,0.65);
          filter: blur(60px);
          border-radius: 999px;
        }
      `}</style>

      <div className="absolute inset-0 bg-gradient-to-br from-[#0b1220] via-[#05060f] to-[#120518]" />
      <div className="pointer-events-none absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-44 -right-44 w-[640px] h-[640px] rounded-full bg-fuchsia-500/18 blur-3xl" />

      <div className="relative w-full flex justify-center">
        <div className="floatShadow absolute -bottom-10 -z-10" />

        <div className="glassCard max-w-2xl w-full rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
          {/* LEFT */}
          <div className="relative bg-[#e1922d] flex items-center justify-center p-5 md:p-6">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-black/12" />
            <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 bg-white/18 blur-3xl rounded-full" />

            <div className="relative">
              <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-5 w-56 h-10 bg-black/25 blur-2xl rounded-full" />
              <div
                ref={boxRef}
                className="will-change-transform"
                style={{ filter: "drop-shadow(0 26px 40px rgba(0,0,0,0.28))" }}
              >
                {animData ? (
                  <Lottie
                    animationData={animData}
                    loop
                    autoplay
                    rendererSettings={{ preserveAspectRatio: "xMidYMid meet" }}
                    className="w-[190px] sm:w-[220px] md:w-[250px]"
                  />
                ) : (
                  <div className="text-white text-center">
                    <p className="font-semibold">Loading...</p>
                    {errMsg && <p className="mt-2 text-sm opacity-90">{errMsg}</p>}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative p-5 sm:p-6">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-orange-50/80 via-orange-100/55 to-white/55" />
            <div className="pointer-events-none absolute inset-0 backdrop-blur-xl" />
            <div className="pointer-events-none absolute left-0 top-0 h-full w-px bg-black/10" />

            <div className="relative">
              <h2 className="text-xl sm:text-2xl font-semibold mb-1 text-black">
                Welcome back
              </h2>
              <p className="text-gray-600 mb-5">Login to continue</p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <InputClean
                  placeholder="Email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  error={errors.email}
                />
                <InputClean
                  placeholder="Password"
                  type="password"
                  name="pass"
                  value={form.pass}
                  onChange={handleChange}
                  error={errors.pass}
                />

                <button
                  type="submit"
                  className="w-full bg-black text-white py-3 rounded-full mt-2
                             hover:opacity-95 hover:shadow-[0_0_0_6px_rgba(0,0,0,0.10)]
                             transition active:scale-[0.99]"
                >
                  Login
                </button>

                <div className="text-center text-sm text-gray-700 pt-1">
                  New here?{" "}
                  <a href="/signup" className="font-semibold underline text-black">
                    Create account
                  </a>
                </div>
              </form>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function InputClean({ placeholder, name, value, onChange, type = "text", error }) {
  const [show, setShow] = useState(false);
  const isPass = type === "password";

  return (
    <div className="w-full">
      <div className="relative">
        <input
          className={`w-full rounded-xl bg-white/60 border px-4 py-3 outline-none
                      transition placeholder:text-gray-500 text-black
                      focus:bg-white/75
                      ${error ? "border-red-400 focus:border-red-500" : "border-black/10 focus:border-black/25"}
                      ${isPass ? "pr-12" : ""}`}
          placeholder={placeholder}
          type={isPass ? (show ? "text" : "password") : type}
          name={name}
          value={value}
          onChange={onChange}
        />
        {isPass && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-black/70 hover:text-black"
          >
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
    </div>
  );
}

export default Login;
