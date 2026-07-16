import { X, Mail, KeyRound} from "lucide-react";
import { useState } from "react";
import api from "../api/axios";

const Login = ({ open, onClose, onSuccess }) => {
  if (!open) return null;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("")

  const submitForm = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email, password
      });
      console.log(res.data);
      onSuccess(res.data.email);
    } catch (error) {
      console.log(error.response.data);
      alert(error.response.data.message);
    }
  } 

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
          Login
        </h2>

        <form onSubmit={submitForm} className="space-y-5">

         <label className="flex gap-2">Email <Mail /></label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg bg-neutral-800 border border-neutral-700"
          />

         <label className="flex gap-2">Password <KeyRound /></label>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg bg-neutral-800 border border-neutral-700"
          />

          <button
            className="w-full py-3 rounded-lg bg-gradient-to-r from-orange-500 to-orange-700"
          >
            Login
          </button>

        </form>

      </div>
    </div>
  );
};

export default Login;