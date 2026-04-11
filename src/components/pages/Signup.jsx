import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faEnvelope, faLock, faShield, faUserPlus } from "@fortawesome/free-solid-svg-icons";

const validationSchema = Yup.object({
  name: Yup.string().min(2, "NAME TOO SHORT").required("NAME IS REQUIRED"),
  email: Yup.string().email("INVALID EMAIL FORMAT").required("EMAIL IS REQUIRED"),
  password: Yup.string().min(6, "MINIMUM 6 CHARACTERS").required("PASSWORD IS REQUIRED"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "PASSWORDS DO NOT MATCH")
    .required("PLEASE CONFIRM PASSWORD"),
});

function Signup({ setIsLoggedIn, setCurrentUser }) {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "", confirmPassword: "" },
    validationSchema,
    onSubmit: (values) => {

      // Check if this email already has an account
      const accounts = JSON.parse(localStorage.getItem("accounts") || "[]");
      const exists = accounts.find((acc) => acc.email === values.email);
      if (exists) {
        formik.setFieldError("email", "ACCOUNT ALREADY EXISTS");
        return;
      }

      // Save new account to the accounts list
      const newUser = { name: values.name, email: values.email, password: values.password };
      accounts.push(newUser);
      localStorage.setItem("accounts", JSON.stringify(accounts));

      // Log them in immediately after signup
      localStorage.setItem("loggedInUser", JSON.stringify(newUser));
      setCurrentUser(newUser);
      setIsLoggedIn(true);
      navigate("/");
    },
  });

  const fields = [
    { name: "name", label: "PILOT NAME", type: "text", placeholder: "John Doe", icon: faUser },
    { name: "email", label: "COMM LINK", type: "email", placeholder: "pilot@galaxy.com", icon: faEnvelope },
    { name: "password", label: "ACCESS CODE", type: "password", placeholder: "••••••••", icon: faLock },
    { name: "confirmPassword", label: "CONFIRM CODE", type: "password", placeholder: "••••••••", icon: faShield },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-pixel text-sm md:text-lg pixel-glow mb-3"
            style={{ color: "#a78bfa", lineHeight: "2.5" }}>ENLIST NOW</h1>
          <p className="font-orbitron text-xs tracking-widest" style={{ color: "#6b7280" }}>
            ── CREATE YOUR PILOT ACCOUNT ──
          </p>
        </div>

        <div className="relative rounded-xl p-5 md:p-8"
          style={{
            background: "rgba(10,0,30,0.85)",
            border: "1px solid rgba(167,139,250,0.3)",
            boxShadow: "0 0 40px rgba(167,139,250,0.1)",
          }}>
          {["top-3 left-3","top-3 right-3","bottom-3 left-3","bottom-3 right-3"].map((pos, i) => (
            <div key={i} className={`absolute ${pos} w-4 h-4`} style={{
              borderTop: i < 2 ? "2px solid #a78bfa" : "none",
              borderBottom: i >= 2 ? "2px solid #a78bfa" : "none",
              borderLeft: i % 2 === 0 ? "2px solid #a78bfa" : "none",
              borderRight: i % 2 === 1 ? "2px solid #a78bfa" : "none",
            }} />
          ))}

          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-4">
            {fields.map(({ name, label, type, placeholder, icon }) => (
              <div key={name}>
                <label className="flex items-center gap-2 font-orbitron text-xs tracking-widest mb-2"
                  style={{ color: "#a78bfa" }}>
                  <FontAwesomeIcon icon={icon} />{label}
                </label>
                <input type={type} name={name} placeholder={placeholder}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values[name]}
                  className="w-full px-4 py-3 rounded-lg font-orbitron text-xs tracking-wide focus:outline-none"
                  style={{
                    background: "rgba(167,139,250,0.05)",
                    border: formik.touched[name] && formik.errors[name]
                      ? "1px solid rgba(239,68,68,0.6)"
                      : "1px solid rgba(167,139,250,0.2)",
                    color: "#e2e8f0",
                  }}
                  onFocus={e => e.target.style.border = "1px solid rgba(167,139,250,0.6)"}
                  onBlur={e => {
                    formik.handleBlur(e);
                    e.target.style.border = formik.errors[name]
                      ? "1px solid rgba(239,68,68,0.6)"
                      : "1px solid rgba(167,139,250,0.2)";
                  }}
                />
                {formik.touched[name] && formik.errors[name] && (
                  <p className="font-orbitron mt-1" style={{ color: "#ef4444", fontSize: "9px" }}>
                    ⚠ {formik.errors[name]}
                  </p>
                )}
              </div>
            ))}

            <button type="submit"
              className="mt-2 w-full py-3 rounded-xl font-pixel tracking-widest cursor-pointer transition-all hover:scale-105"
              style={{
                background: "rgba(167,139,250,0.15)", border: "1px solid rgba(167,139,250,0.5)",
                color: "#a78bfa", boxShadow: "0 0 20px rgba(167,139,250,0.2)", fontSize: "9px",
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 40px rgba(167,139,250,0.5)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "0 0 20px rgba(167,139,250,0.2)"}>
              <FontAwesomeIcon icon={faUserPlus} className="mr-2" />
              LAUNCH ACCOUNT
            </button>

            <p className="text-center font-orbitron text-xs" style={{ color: "#6b7280" }}>
              ALREADY ENLISTED?{" "}
              <span className="cursor-pointer" style={{ color: "#22d3ee" }}
                onClick={() => navigate("/login")}
                onMouseEnter={e => e.currentTarget.style.textShadow = "0 0 8px #22d3ee"}
                onMouseLeave={e => e.currentTarget.style.textShadow = "none"}>
                LOGIN HERE
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;