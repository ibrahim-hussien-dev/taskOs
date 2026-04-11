import { useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faEnvelope, faMeteor, faFileCode, faSave, faCamera } from "@fortawesome/free-solid-svg-icons";

function Profile({ currentUser, setCurrentUser }) {
  const fileRef = useRef(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      // Save avatar to the current user
      const updated = { ...currentUser, avatar: reader.result };
      setCurrentUser(updated);
      // Update in loggedInUser and in the accounts list
      localStorage.setItem("loggedInUser", JSON.stringify(updated));
      const accounts = JSON.parse(localStorage.getItem("accounts") || "[]");
      const updatedAccounts = accounts.map((acc) =>
        acc.email === updated.email ? updated : acc
      );
      localStorage.setItem("accounts", JSON.stringify(updatedAccounts));
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-xl mx-auto px-4 md:px-6 py-8 md:py-12">

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-8">
        <div className="relative cursor-pointer group flex-shrink-0" onClick={() => fileRef.current.click()}>
          {currentUser?.avatar ? (
            <img src={currentUser.avatar} alt="avatar"
              className="w-20 h-20 rounded-full object-cover float"
              style={{ border: "2px solid rgba(167,139,250,0.5)", boxShadow: "0 0 20px rgba(167,139,250,0.3)" }} />
          ) : (
            <div className="w-20 h-20 rounded-full flex items-center justify-center font-pixel text-2xl float"
              style={{
                background: "rgba(167,139,250,0.15)",
                border: "2px solid rgba(167,139,250,0.5)",
                boxShadow: "0 0 20px rgba(167,139,250,0.3)",
                color: "#a78bfa",
              }}>
              {currentUser?.name ? currentUser.name[0].toUpperCase() : "?"}
            </div>
          )}
          <div className="absolute inset-0 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: "rgba(0,0,0,0.6)" }}>
            <FontAwesomeIcon icon={faCamera} style={{ color: "#a78bfa" }} />
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full"
            style={{ background: "#22c55e", border: "2px solid #020008", boxShadow: "0 0 6px #22c55e" }} />
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImage} />
        </div>

        <div className="text-center sm:text-left">
          <h1 className="font-pixel text-xs md:text-sm pixel-glow mb-1" style={{ color: "#a78bfa" }}>
            PILOT PROFILE
          </h1>
          <p className="font-orbitron text-sm md:text-base font-bold mt-2" style={{ color: "#e2e8f0" }}>
            {currentUser?.name || "UNKNOWN"}
          </p>
          <p className="font-orbitron text-xs mt-1" style={{ color: "#6b7280" }}>
            {currentUser?.email || "—"}
          </p>
        </div>
      </div>

      {/* Upload button */}
      <button onClick={() => fileRef.current.click()}
        className="flex items-center gap-2 mb-6 px-4 py-2 rounded-lg font-orbitron text-xs tracking-wider cursor-pointer transition-all w-full sm:w-auto justify-center sm:justify-start"
        style={{
          background: "rgba(167,139,250,0.1)",
          border: "1px solid rgba(167,139,250,0.3)",
          color: "#a78bfa",
        }}>
        <FontAwesomeIcon icon={faCamera} />
        UPLOAD AVATAR
      </button>

      {/* Info cards — read only from signup data */}
      <div className="flex flex-col gap-4">
        {[
          { label: "PILOT NAME", value: currentUser?.name, icon: faUser },
          { label: "COMM LINK", value: currentUser?.email, icon: faEnvelope },
        ].map(({ label, value, icon }) => (
          <div key={label} className="rounded-xl p-4"
            style={{
              background: "rgba(10,0,30,0.8)",
              border: "1px solid rgba(167,139,250,0.15)",
            }}>
            <label className="flex items-center gap-2 font-orbitron text-xs tracking-widest mb-2"
              style={{ color: "#7c3aed" }}>
              <FontAwesomeIcon icon={icon} />{label}
            </label>
            <p className="font-orbitron text-xs" style={{ color: "#e2e8f0" }}>
              {value || "—"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;