import { useRef } from "react";
import { X } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const RegisterOTP = ({ open, onClose, email, purpose }) => {
  if (!open) return null;
  const { checkLogin } = useAuth();

  const inputRefs = useRef([]);

  // Move cursor to next input
  const handleInput = (e, index) => {
    const value = e.target.value;

    if (!/^\d?$/.test(value)) {
      e.target.value = "";
      return;
    }

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Move cursor back
  const handleKeyDown = (e, index) => {
    if (
      e.key === "Backspace" &&
      !e.target.value &&
      index > 0
    ) {
      inputRefs.current[index - 1].focus();
    }
  };

  // Verify OTP
  const verifyOTP = async () => {
    let otp = "";

    inputRefs.current.forEach((input) => {
      otp += input.value;
    });

    if (otp.length !== 6) {
      alert("Please enter complete OTP");
      return;
    }

    try {
      const url = purpose === "register" ? "/auth/verify-otp" : "/auth/verify-login-otp"

      const res = await api.post(url, {
        email,
        otp,
      });

      console.log(res.data);

      alert(res.data.message);

      await checkLogin();
      // Close OTP popup
      onClose();

      window.location.reload();

      // Later you can navigate to dashboard here
      // navigate("/dashboard");

    } catch (error) {
      console.log(error);

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Something went wrong");
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">

      <div className="relative flex flex-col items-center bg-white rounded-2xl shadow-lg p-8 w-[380px]">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-700 hover:text-black"
        >
          <X size={22} />
        </button>

        <h2 className="text-2xl font-semibold text-gray-900">
          Email Verify OTP
        </h2>

        <p className="mt-2 text-sm text-gray-600 text-center">
          Enter the 6-digit code sent to your email
        </p>

        <p className="mt-2 text-indigo-600 font-medium break-all">
          {email}
        </p>

        {/* OTP Boxes */}
        <div className="grid grid-cols-6 gap-2 mt-8 w-full">

          {[...Array(6)].map((_, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              maxLength={1}
              onInput={(e) => handleInput(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="h-12 text-center text-xl text-black rounded-lg border border-indigo-200 bg-indigo-50 outline-none focus:border-indigo-600"
            />
          ))}

        </div>

        {/* Verify Button */}
        <button
          onClick={verifyOTP}
          className="mt-8 w-full h-12 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium transition"
        >
          Verify Email
        </button>

      </div>

    </div>
  );
};

export default RegisterOTP;