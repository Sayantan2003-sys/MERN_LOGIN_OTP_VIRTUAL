import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../assets/logo.png";
import { navItems } from "../constants";
import Login from "../pages/Login";
import Register from "../pages/Register";
import RegisterOTP from "../pages/RegisterOTP";
import { CircleUserRound, DoorOpen } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios"

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showRegisterOTP, setShowRegisterOTP] = useState(false);
  const [registerEmail, setRegisterEmail] = useState("");
  const { user, setUser } = useAuth();
  const [showProfile, setShowProfile] = useState(false);
  const [otpPurpose, setOtpPurpose] = useState("register");

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setUser(null);
    setShowProfile(false);
  }

  return (
    <>
      <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
        <div className="container px-4 mx-auto relative lg:text-sm">
          <div className="flex justify-between items-center">
            <div className="flex items-center flex-shrink-0">
              <img className="h-10 w-10 mr-2" src={logo} alt="Logo" />
              <span className="text-xl tracking-tight">VirtualR</span>
            </div>
            <ul className="hidden lg:flex ml-14 space-x-12">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>

            <div className="hidden lg:flex space-x-8 items-center">
              {!user ? (
                <>
                  <button onClick={() => setShowLogin(true)}
                    className="py-2 px-3 border rounded-md">
                    Sign In
                  </button>

                  <button onClick={() => setShowRegister(true)}
                    className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md">
                    Create an account
                  </button>
                </>
              ) : (
                <div className="relative">

                  <button onClick={() => setShowProfile(!showProfile)}>
                    <CircleUserRound size={36} />
                  </button>
                  {showProfile && (
                    <div className="absolute right-0 mt-3 w-72 bg-neutral-900 rounded-lg shadow-xl border border-neutral-700 p-5">

                      <h2 className="font-semibold text-lg">
                        {user.name}
                      </h2>

                      <p className="text-sm text-neutral-400 break-all">
                        {user.email}
                      </p>

                      <hr className="my-4 border-neutral-700" />
                      <button onClick={logout} className="flex py-2 px-4 rounded border border-neutral-700 gap-2">
                        Logout <DoorOpen size={22}/>
                      </button>

                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="lg:hidden md:flex flex-col justify-end">
              <button onClick={toggleNavbar}>
                {mobileDrawerOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
          {mobileDrawerOpen && (
            <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden">
              <ul>
                {navItems.map((item, index) => (
                  <li key={index} className="py-4">
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
              <div className="flex space-x-6">
                <button onClick={() => setShowLogin(true)}
                  className="py-2 px-3 border rounded-md">
                  Sign In
                </button>

                <button onClick={() => setShowRegister(true)}
                  className="py-2 px-3 rounded-md bg-gradient-to-r from-orange-500 to-orange-800">
                  Create an account
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <Login 
      open={showLogin} 
      onClose={() => setShowLogin(false)}
      onSuccess={(email) => {
        setShowLogin(false);
        setRegisterEmail(email);
        setOtpPurpose("login");
        setShowRegisterOTP(true);
      }} 
      />

      <Register
        open={showRegister}
        onClose={() => setShowRegister(false)}
        onSuccess={(email) => {
          setShowRegister(false);
          setRegisterEmail(email);
          setOtpPurpose("register");
          setShowRegisterOTP(true);
          
        }}
      />

      <RegisterOTP
        open={showRegisterOTP}
        onClose={() => setShowRegisterOTP(false)}
        email={registerEmail}
        purpose={otpPurpose}
      />
    </>
  );
};

export default Navbar;
