import { useState } from "react";
import api from "./api";
import { styles } from "./SignupStyles";

export default function Signup() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [otp, setOtp] = useState("");
  const [hover, setHover] = useState(false);
  const [focusInput, setFocusInput] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const sendOtp = async () => {
    try {
      const res = await api.post("/register", form);
      alert(res.data.msg);
      setStep(2);
    } catch (err) {
      alert(err.response?.data?.msg || "Error sending OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await api.post("/verify-otp", { email: form.email, otp });
      alert(res.data.msg);
      setStep(3);
    } catch (err) {
      alert(err.response?.data?.msg || "Invalid OTP");
    }
  };

  const getInputStyle = (name) => 
    focusInput === name ? { ...styles.input, ...styles.inputFocus } : styles.input;

  return (
    <div style={styles.container}>
      <h2 style={{ marginBottom: "20px", color: "#333" }}>Signup with Email OTP</h2>

      {step === 1 && (
        <div style={styles.card}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            style={getInputStyle("name")}
            onFocus={() => setFocusInput("name")}
            onBlur={() => setFocusInput("")}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={getInputStyle("email")}
            onFocus={() => setFocusInput("email")}
            onBlur={() => setFocusInput("")}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={getInputStyle("password")}
            onFocus={() => setFocusInput("password")}
            onBlur={() => setFocusInput("")}
          />
          <button
            style={{ ...styles.button, ...(hover ? styles.buttonHover : {}) }}
            onClick={sendOtp}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            Send OTP
          </button>
        </div>
      )}

      {step === 2 && (
        <div style={styles.card}>
          <p style={styles.infoText}>Enter the OTP sent to your email:</p>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={getInputStyle("otp")}
            onFocus={() => setFocusInput("otp")}
            onBlur={() => setFocusInput("")}
          />
          <button
            style={{ ...styles.button, ...(hover ? styles.buttonHover : {}) }}
            onClick={verifyOtp}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
          >
            Verify OTP
          </button>
        </div>
      )}

      {step === 3 && (
        <div style={styles.card}>
          <h3 style={styles.successMsg}>🎉 Signup Successful!</h3>
          <p style={styles.infoText}>Your email has been verified.</p>
        </div>
      )}
    </div>
  );
}
