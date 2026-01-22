import React, { useState, useEffect, useRef } from "react";
import Lottie from "lottie-react";

const Sign_up = () => {
  let [form, setform] = useState({
    name: "",
    email: "",
    age: "",
    city: "",
    contact: "",
    pass: "",
    cpass: "",
  });

  let handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();

    let vaild = true;

    if (form.name.trim() == "") {
      alert("Please enter name");
      vaild = false;
    } 
    else if (isNaN(form.age)) {
      alert("Please entre number only");
      vaild = false;
    }
    else if(form.age.trim()=="" ){
            alert("please enter contact")
             vaild=false
        }

    else if(form.email.trim()==""){
            alert("Please entre email")
             vaild=false
        }

    else if(!(form.email.includes("@") && form.email.includes(".com"))){
             alert("Please entre correct email")
              vaild=false
        }

    else if(form.city.trim()==""){
            alert("please entre city")
             vaild=false
        }

    else if(form.contact.trim()==""){
            alert("please entre contact")
             vaild=false
        }
    else if (isNaN(form.contact)) {
      alert("Please entre contact number only");
      vaild = false;
    }
    else if(form.contact.length!=10){
            alert("please entre contact")
             vaild=false
        }

        
    else if(form.pass.trim()==""){
            alert("please entre paasword")
             vaild=false
        }
    if(!(form.pass.match(/[1234567890]/) && form.pass.match(/[!@#$%^&*]/) && form.pass.match(/[a-z]/) && form.pass.match(/[A-Z]/))){
          alert("please entre  correct password")
             vaild=false
      }

    
    else if(form.cpass.trim()==""){
            alert("please entre confirm password")
             vaild=false
        }

    if(form.pass!=form.cpass){
         alert("please correct confirm password ")
             vaild=false

    }


    if (vaild) {
      let users = JSON.parse(localStorage.getItem("users")) || [];

      let alreadyuser = users.find((e) => {
        return e.email == form.email;
      });

      if (alreadyuser) {
        alert("Already a User");
        return;
      }

      users.push(form);
      localStorage.setItem("users", JSON.stringify(users));
      alert("Sign up success");
    }
  };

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

  // ✅ CURSOR MOVEMENT 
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

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden relative px-4">
      <style>{`
        html, body { height: 100%; margin: 0; overflow: hidden; }

        /* ✅ main glass card (clean) */
        .glassCard{
          background: rgba(255,255,255,0.14);
          border: 1px solid rgba(255,255,255,0.22);
          backdrop-filter: blur(26px);
          -webkit-backdrop-filter: blur(26px);
          box-shadow: 0 55px 160px rgba(0,0,0,0.60);
        }

        /* ✅ soft floating shadow under card */
        .floatShadow{
          width: 68%;
          height: 60px;
          background: rgba(0,0,0,0.65);
          filter: blur(60px);
          border-radius: 999px;
        }
      `}</style>

      {/* background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0b1220] via-[#05060f] to-[#120518]" />
      <div className="pointer-events-none absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-44 -right-44 w-[640px] h-[640px] rounded-full bg-fuchsia-500/18 blur-3xl" />

      <div className="relative w-full flex justify-center">
        <div className="floatShadow absolute -bottom-10 -z-10" />

        {/* ✅ CARD SMALLER (max-w-3xl) */}
        <div className="glassCard max-w-3xl w-full rounded-3xl overflow-hidden grid md:grid-cols-2">
          {/* LEFT */}
          <div className="relative bg-[#e1922d] flex items-center justify-center p-6 md:p-8">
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
                    className="w-[220px] sm:w-[260px] md:w-[290px]"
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

          {/* RIGHT (✅ warm tint glass but CLEAN + readable) */}
          <div className="relative p-6 sm:p-8">
            {/* warm glass overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-orange-50/80 via-orange-100/55 to-white/55" />
            <div className="pointer-events-none absolute inset-0 backdrop-blur-xl" />
            {/* subtle border line between panels */}
            <div className="pointer-events-none absolute left-0 top-0 h-full w-px bg-black/10" />

            <div className="relative">
              <h2 className="text-2xl sm:text-3xl font-semibold mb-1 text-black">
                Create your account
              </h2>
              <p className="text-gray-600 mb-5">Welcome back</p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <InputClean
                  placeholder="Full Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />
                <InputClean
                  placeholder="Email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                />
                <InputClean
                  placeholder="Age"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                />
                <InputClean
                  placeholder="City"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                />
                <InputClean
                  placeholder="Contact"
                  name="contact"
                  value={form.contact}
                  onChange={handleChange}
                />
                <InputClean
                  placeholder="Password"
                  type="password"
                  name="pass"
                  value={form.pass}
                  onChange={handleChange}
                />
                <InputClean
                  placeholder="Confirm Password"
                  type="password"
                  name="cpass"
                  value={form.cpass}
                  onChange={handleChange}
                />

                <button
                  type="submit"
                  className="w-full bg-black text-white py-3 rounded-full mt-2 hover:opacity-90 transition active:scale-[0.99]"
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

function InputClean({ placeholder, name, value, onChange, type = "text" }) {
  return (
    <input
      className="w-full rounded-xl bg-white/60 border border-black/10
                 px-4 py-3 outline-none
                 focus:bg-white/75 focus:border-black/25
                 transition
                 placeholder:text-gray-500 text-black"
      placeholder={placeholder}
      type={type}
      name={name}
      value={value}
      onChange={onChange}
    />
  );
}

export default Sign_up;
