import { useState } from "react";
import { X, Mail, KeyRound, User} from "lucide-react";
import api from "../api/axios";

const Register = ({ open, onClose, onSuccess }) => {
  if (!open) return null;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register",
      {
        name, email, password
      });
      onSuccess(res.data.email);
      
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-neutral-900 w-[90%] max-w-md rounded-xl p-8 relative">

        <button
          onClick={onClose}
          className="absolute right-4 top-4"
        >
          <X />
        </button>

        <h2 className="text-3xl font-bold mb-6 text-center">
          Create Account
        </h2>

        <form onSubmit={submitForm} className="space-y-5">

          <label className="flex gap-1">UserName <User /></label>

          <input
            type="text"
            placeholder="Username"
            className="w-full p-3 rounded-lg bg-neutral-800 border border-neutral-700"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="flex gap-1">Email <Mail /></label>
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-neutral-800 border border-neutral-700"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="flex gap-1">Password <KeyRound /></label>
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-neutral-800 border border-neutral-700"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="w-full py-3 rounded-lg bg-gradient-to-r from-orange-500 to-orange-700"
          >
            Register
          </button>

        </form>

      </div>
    </div>
  );
};

export default Register;