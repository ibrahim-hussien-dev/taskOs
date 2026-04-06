import { useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faEnvelope, faMeteor, faFileCode, faSave, faCamera } from "@fortawesome/free-solid-svg-icons";

const fields = [
  { key: "name", label: "PILOT NAME", type: "text", placeholder: "John Doe", icon: faUser },
  { key: "email", label: "COMM LINK", type: "email", placeholder: "john@galaxy.com", icon: faEnvelope },
  { key: "age", label: "STAR AGE", type: "number", placeholder: "30", icon: faMeteor },
  { key: "bio", label: "MISSION LOG", type: "textarea", placeholder: "I am a space developer...", icon: faFileCode },
];

function Profile({ userInfo, setuserInfo }) {
  const fileRef = useRef(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setuserInfo({ ...userInfo, avatar: reader.result });
    reader.readAsDataURL(file);
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-12">

      {/* Header */}
      <div className="flex items-center gap-4 mb-10">

        {/* Avatar upload */}
        <div className="relative cursor-pointer group" onClick={() => fileRef.current.click()}>
          {userInfo.avatar ? (
            <img src={userInfo.avatar} alt="avatar"
              className="w-16 h-16 rounded-full object-cover float"
              style={{
                border: "2px solid rgba(167,139,250,0.5)",
                boxShadow: "0 0 20px rgba(167,139,250,0.3)",
              }} />
          ) : (
            <div className="w-16 h-16 rounded-full flex items-center justify-center font-pixel text-xl float"
              style={{
                background: "rgba(167,139,250,0.15)",
                border: "2px solid rgba(167,139,250,0.5)",
                boxShadow: "0 0 20px rgba(167,139,250,0.3)",
                color: "#a78bfa",
              }}>
              {userInfo.name ? userInfo.name[0].toUpperCase() : "?"}
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: "rgba(0,0,0,0.6)" }}>
            <FontAwesomeIcon icon={faCamera} style={{ color: "#a78bfa" }} />
          </div>

          {/* Online dot */}
          <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full"
            style={{ background: "#22c55e", border: "2px solid #020008", boxShadow: "0 0 6px #22c55e" }} />

          {/* Hidden file input */}
          <input ref={fileRef} type="file" accept="image/*"
            className="hidden" onChange={handleImage} />
        </div>

        <div>
          <h1 className="font-pixel text-sm pixel-glow" style={{ color: "#a78bfa" }}>PILOT PROFILE</h1>
          <p className="font-orbitron text-xs mt-1" style={{ color: "#6b7280" }}>
            {userInfo.name || "UNKNOWN COMMANDER"}
          </p>
          {userInfo.email && (
            <p className="font-orbitron text-xs mt-1" style={{ color: "#4b5563", fontSize: "10px" }}>
              {userInfo.email}
            </p>
          )}
        </div>
      </div>

      {/* Upload button */}
      <button onClick={() => fileRef.current.click()}
        className="flex items-center gap-2 mb-6 px-4 py-2 rounded-lg font-orbitron text-xs tracking-wider cursor-pointer transition-all"
        style={{
          background: "rgba(167,139,250,0.1)",
          border: "1px solid rgba(167,139,250,0.3)",
          color: "#a78bfa",
        }}
        onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 15px rgba(167,139,250,0.3)"}
        onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
        <FontAwesomeIcon icon={faCamera} />
        UPLOAD AVATAR
      </button>

      {/* Fields */}
      <div className="flex flex-col gap-4">
        {fields.map(({ key, label, type, placeholder, icon }) => (
          <div key={key} className="rounded-xl p-4 transition-all"
            style={{
              background: "rgba(10,0,30,0.8)",
              border: "1px solid rgba(167,139,250,0.15)",
            }}>
            <label className="flex items-center gap-2 font-orbitron text-xs tracking-widest mb-3"
              style={{ color: "#7c3aed" }}>
              <FontAwesomeIcon icon={icon} />
              {label}
            </label>
            {type === "textarea" ? (
              <textarea rows={3} placeholder={placeholder}
                value={userInfo[key] || ""}
                onChange={(e) => setuserInfo({ ...userInfo, [key]: e.target.value })}
                className="w-full bg-transparent font-orbitron text-xs tracking-wide focus:outline-none resize-none"
                style={{ color: "#e2e8f0" }}
                onFocus={e => e.target.parentElement.style.border = "1px solid rgba(167,139,250,0.5)"}
                onBlur={e => e.target.parentElement.style.border = "1px solid rgba(167,139,250,0.15)"}
              />
            ) : (
              <input type={type} placeholder={placeholder}
                value={userInfo[key] || ""}
                onChange={(e) => setuserInfo({ ...userInfo, [key]: e.target.value })}
                className="w-full bg-transparent font-orbitron text-xs tracking-wide focus:outline-none"
                style={{ color: "#e2e8f0" }}
                onFocus={e => e.target.parentElement.style.border = "1px solid rgba(167,139,250,0.5)"}
                onBlur={e => e.target.parentElement.style.border = "1px solid rgba(167,139,250,0.15)"}
              />
            )}
          </div>
        ))}
      </div>

      {/* Save */}
      <button
        onClick={() => alert(JSON.stringify(userInfo))}
        className="mt-6 w-full py-3 rounded-xl font-pixel text-xs tracking-widest cursor-pointer transition-all hover:scale-105 flicker"
        style={{
          background: "rgba(167,139,250,0.15)",
          border: "1px solid rgba(167,139,250,0.5)",
          color: "#a78bfa",
          boxShadow: "0 0 20px rgba(167,139,250,0.2)",
          fontSize: "9px",
        }}
        onMouseEnter={e => e.currentTarget.style.boxShadow = "0 0 40px rgba(167,139,250,0.5)"}
        onMouseLeave={e => e.currentTarget.style.boxShadow = "0 0 20px rgba(167,139,250,0.2)"}>
        <FontAwesomeIcon icon={faSave} className="mr-2" />
        SAVE PROFILE
      </button>
    </div>
  );
}

export default Profile;