import React, { useState, useEffect, useRef } from "react";
import Lottie from "lottie-react";

const Sign_up = () => {
  const initialForm = {
    name: "",
    email: "",
    age: "",
    city: "",
    contact: "",
    pass: "",
    cpass: "",
  };

  let [form, setform] = useState(initialForm);

  // ✅ inline errors state (alerts same rahenge)
  const [errors, setErrors] = useState({});

  let handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });

    // ✅ live clear error for that field
    const key = e.target.name;
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: "" }));
    }
  };

  let handleSubmit = (e) => {
    e.preventDefault();

    let vaild = true;

    // ✅ fresh error object
    const nextErrors = {};

    if (form.name.trim() == "") {
      alert("Please enter name");
      nextErrors.name = "Name is required";
      vaild = false;
    } else if (isNaN(form.age)) {
      alert("Please entre number only");
      nextErrors.age = "Age must be a number";
      vaild = false;
    } else if (form.age.trim() == "") {
      alert("please enter contact");
      nextErrors.age = "Age is required";
      vaild = false;
    } else if (form.email.trim() == "") {
      alert("Please entre email");
      nextErrors.email = "Email is required";
      vaild = false;
    } else if (!(form.email.includes("@") && form.email.includes(".com"))) {
      alert("Please entre correct email");
      nextErrors.email = "Enter a valid email";
      vaild = false;
    } else if (form.city.trim() == "") {
      alert("please entre city");
      nextErrors.city = "City is required";
      vaild = false;
    } else if (form.contact.trim() == "") {
      alert("please entre contact");
      nextErrors.contact = "Contact is required";
      vaild = false;
    } else if (isNaN(form.contact)) {
      alert("Please entre contact number only");
      nextErrors.contact = "Contact must be a number";
      vaild = false;
    } else if (form.contact.length != 10) {
      alert("please entre contact");
      nextErrors.contact = "Contact must be 10 digits";
      vaild = false;
    } else if (form.pass.trim() == "") {
      alert("please entre paasword");
      nextErrors.pass = "Password is required";
      vaild = false;
    }

    // password rule wala if chain ke bahar (same as before)
    if (
      !(
        form.pass.match(/[1234567890]/) &&
        form.pass.match(/[!@#$%^&*]/) &&
        form.pass.match(/[a-z]/) &&
        form.pass.match(/[A-Z]/)
      )
    ) {
      alert("please entre  correct password");
      nextErrors.pass =
        "Password must include A-Z, a-z, 0-9 and special (!@#$%^&*)";
      vaild = false;
    } else if (form.cpass.trim() == "") {
      alert("please entre confirm password");
      nextErrors.cpass = "Confirm password is required";
      vaild = false;
    }

    if (form.pass != form.cpass) {
      alert("please correct confirm password ");
      nextErrors.cpass = "Passwords do not match";
      vaild = false;
    }

    setErrors(nextErrors);

    if (vaild) {
      let users = JSON.parse(localStorage.getItem("users")) || [];

      let alreadyuser = users.find((e) => {
        return e.email == form.email;
      });

      if (alreadyuser) {
        alert("Already a User");
        setErrors((prev) => ({ ...prev, email: "Email already exists" }));
        return;
      }

      users.push(form);
      localStorage.setItem("users", JSON.stringify(users));
      alert("Sign up success");

      setform(initialForm);
      setErrors({});
    }
  };

  const [animData, setAnimData] = useState(null);
  const [errMsg, setErrMsg] = useState("");

  // parrot tilt (existing)
  const boxRef = useRef(null);
  const target = useRef({ rx: 0, ry: 0 });
  const current = useRef({ rx: 0, ry: 0 });
  const rafId = useRef(null);

  // ✅ card tilt + card glow refs
  const cardRef = useRef(null);
  const glowLayerRef = useRef(null);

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

  // ✅ CURSOR MOVEMENT (existing parrot tilt)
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

  // ✅ PURE CSS/JS: Premium card tilt + glow only inside card (no GSAP)
  useEffect(() => {
    const card = cardRef.current;
    const glow = glowLayerRef.current;
    if (!card || !glow) return;

    let raf = null;

    const onMove = (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;

      const px = x / r.width;
      const py = y / r.height;

      const rotY = (px - 0.5) * 14; // -7 to +7
      const rotX = -(py - 0.5) * 12; // -6 to +6

      // glow position in %
      const gx = (px * 100).toFixed(2);
      const gy = (py * 100).toFixed(2);

      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.transform = `perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-2px)`;
        glow.style.setProperty("--gx", `${gx}%`);
        glow.style.setProperty("--gy", `${gy}%`);
        glow.style.opacity = "1";
      });
    };

    const onLeave = () => {
      if (raf) cancelAnimationFrame(raf);
      card.style.transform = `perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
      glow.style.opacity = "0";
    };

    card.addEventListener("mousemove", onMove);
    card.addEventListener("mouseleave", onLeave);

    return () => {
      card.removeEventListener("mousemove", onMove);
      card.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden relative px-4">
      <style>{`
        html, body { height: 100%; margin: 0; overflow: hidden; }

        /* ===== Better Animated Background (pure CSS) ===== */
        .bgWrap{
          position:absolute; inset:0;
          background:
            radial-gradient(1000px 700px at 15% 20%, rgba(99,102,241,.34), transparent 60%),
            radial-gradient(900px 650px at 85% 85%, rgba(236,72,153,.28), transparent 58%),
            radial-gradient(900px 700px at 55% 10%, rgba(255,122,24,.14), transparent 62%),
            linear-gradient(135deg, #050617 0%, #0b1220 45%, #12031a 100%);
        }

        .blob{
          position:absolute;
          border-radius:999px;
          filter: blur(60px);
          opacity:.55;
          mix-blend-mode: screen;
          animation: floaty 10s ease-in-out infinite;
        }

        .blob.b1{ width:520px; height:520px; left:-160px; top:-160px; background: rgba(99,102,241,.55); animation-duration: 12s; }
        .blob.b2{ width:640px; height:640px; right:-220px; bottom:-220px; background: rgba(236,72,153,.45); animation-duration: 14s; }
        .blob.b3{ width:520px; height:520px; left:40%; top:-240px; background: rgba(255,122,24,.28); animation-duration: 16s; }

        @keyframes floaty{
          0%{ transform: translate3d(0,0,0) scale(1); }
          50%{ transform: translate3d(35px, 25px, 0) scale(1.06); }
          100%{ transform: translate3d(0,0,0) scale(1); }
        }

        /* subtle moving grain */
        .grain{
          position:absolute; inset:-40%;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)' opacity='.35'/%3E%3C/svg%3E");
          opacity:.08;
          animation: grainMove 8s steps(10) infinite;
          pointer-events:none;
        }
        @keyframes grainMove{
          0%{ transform: translate3d(0,0,0); }
          100%{ transform: translate3d(-10%, -10%, 0); }
        }

        /* ===== Card ===== */
        .glassCard{
          position: relative;
          background: rgba(255,255,255,0.14);
          border: 1px solid rgba(255,255,255,0.18);
          backdrop-filter: blur(26px);
          -webkit-backdrop-filter: blur(26px);
          box-shadow: 0 45px 140px rgba(0,0,0,0.58);
          transform-style: preserve-3d;
          will-change: transform;
          transition: transform .25s ease;
        }

        /* glow only INSIDE card */
        .cardGlow{
          position:absolute;
          inset:0;
          border-radius: 24px;
          pointer-events:none;
          opacity:0;
          transition: opacity .2s ease;
          /* cursor position vars */
          --gx: 50%;
          --gy: 50%;
          background:
            radial-gradient(420px 320px at var(--gx) var(--gy),
              rgba(255, 122, 24, .22),
              rgba(99, 102, 241, .14) 35%,
              transparent 70%);
          mix-blend-mode: screen;
        }

        .floatShadow{
          width: 60%;
          height: 52px;
          background: rgba(0,0,0,0.62);
          filter: blur(58px);
          border-radius: 999px;
        }

        /* ===== Button (simple premium hover) ===== */
        .btnNice{
          background: rgba(10,10,14,.95);
          border: 1px solid rgba(255,255,255,0.14);
          transition: transform .22s ease, box-shadow .22s ease, background .22s ease;
        }
        .btnNice:hover{
          background: linear-gradient(135deg, rgba(255,122,24,.95), rgba(255,64,129,.92));
          box-shadow: 0 18px 50px rgba(255,122,24,0.18);
          transform: translateY(-1px);
        }
        .btnNice:active{ transform: scale(.99); }
      `}</style>

      {/* background */}
      <div className="bgWrap" />
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <div className="grain" />

      <div className="relative w-full flex justify-center">
        <div className="floatShadow absolute -bottom-10 -z-10" />

        {/* ✅ card with glow + tilt */}
        <div
          ref={cardRef}
          className="glassCard max-w-xl w-full rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
        >
          <div ref={glowLayerRef} className="cardGlow" />

          {/* LEFT */}
          <div className="relative bg-[#e1922d] flex items-center justify-center p-4 md:p-5">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-black/12" />
            <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 bg-white/16 blur-3xl rounded-full" />

            <div className="relative">
              <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-4 w-52 h-9 bg-black/22 blur-2xl rounded-full" />

              <div
                ref={boxRef}
                className="will-change-transform"
                style={{ filter: "drop-shadow(0 22px 34px rgba(0,0,0,0.26))" }}
              >
                {animData ? (
                  <Lottie
                    animationData={animData}
                    loop
                    autoplay
                    rendererSettings={{ preserveAspectRatio: "xMidYMid meet" }}
                    className="w-[165px] sm:w-[195px] md:w-[220px]"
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
          <div className="relative p-4 sm:p-5">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-orange-50/80 via-orange-100/55 to-white/55" />
            <div className="pointer-events-none absolute inset-0 backdrop-blur-xl" />
            <div className="pointer-events-none absolute left-0 top-0 h-full w-px bg-black/5" />

            <div className="relative">
              <h2 className="text-lg sm:text-xl font-semibold mb-1 text-black">
                Create your account
              </h2>
              <p className="text-gray-600 mb-4 text-sm">Welcome back</p>

              <form onSubmit={handleSubmit} className="space-y-2.5">
                <InputClean
                  placeholder="Full Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  error={errors.name}
                />
                <InputClean
                  placeholder="Email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  error={errors.email}
                />
                <InputClean
                  placeholder="Age"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  error={errors.age}
                />
                <InputClean
                  placeholder="City"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  error={errors.city}
                />
                <InputClean
                  placeholder="Contact"
                  name="contact"
                  value={form.contact}
                  onChange={handleChange}
                  error={errors.contact}
                />
                <InputClean
                  placeholder="Password"
                  type="password"
                  name="pass"
                  value={form.pass}
                  onChange={handleChange}
                  error={errors.pass}
                />
                <InputClean
                  placeholder="Confirm Password"
                  type="password"
                  name="cpass"
                  value={form.cpass}
                  onChange={handleChange}
                  error={errors.cpass}
                />

                <button
                  type="submit"
                  className="btnNice w-full text-white py-2.5 rounded-full mt-2
                             transition"
                >
                  Sign Up
                </button>

                <div className="text-center text-sm text-gray-700 pt-1">
                  Already signed up?{" "}
                  <a href="/login" className="font-semibold underline text-black">
                    Login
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

// ✅ InputClean: same as your current (password show/hide + inline error)
function InputClean({ placeholder, name, value, onChange, type = "text", error }) {
  const [show, setShow] = useState(false);
  const isPass = type === "password";

  return (
    <div className="w-full">
      <div className="relative">
        <input
          className={`w-full rounded-xl bg-white/70 border px-4 py-2.5 outline-none
                      transition placeholder:text-gray-500 text-black
                      focus:bg-white/85 focus:ring-2 focus:ring-black/10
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

export default Sign_up;
