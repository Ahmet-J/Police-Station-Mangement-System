import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "@/Redux/store"
import { loginfn, resetloginstate } from "@/Redux/slice/pages/login"
import { setUser } from "../Redux/slice/pages/userinfo"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { Eye, EyeOff } from "lucide-react"

export default function LoginForm() {
  const loginState = useSelector((state: RootState) => state.loginpage)
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)

  const toastId = "login"

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    dispatch(loginfn({ email, password }))
  }

  useEffect(() => {
    if (loginState.isLoading) toast.loading("Logging in...", { id: toastId })

    if (loginState.isSuccess) {
      toast.success("Successfully Logged In", { id: toastId })

      if (remember) localStorage.setItem("token", loginState.data.token)

      dispatch(setUser({ token: loginState.data.token }))
      navigate("/dashboard")
      dispatch(resetloginstate())
    }

    if (loginState.isError) {
      toast.error(loginState.message, { id: toastId })
      dispatch(resetloginstate())
    }
  }, [loginState, dispatch, navigate, remember])

  return (
    <div className="min-h-screen flex bg-slate-950">

      {/* LEFT SIDE DESIGN */}
      <div className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden">

        <div className="absolute w-[600px] h-[600px] bg-blue-600 opacity-30 blur-[180px] rounded-full animate-pulse"></div>
        <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-30 blur-[160px] rounded-full bottom-0 right-0 animate-pulse"></div>

        <div className="relative text-center px-20">
          <h1 className="text-5xl font-bold text-white leading-tight">
            Police Station <br /> Management System <br /> Officer Portal
          </h1>

          <p className="text-gray-300 mt-6 text-lg">
            Secure dashboard for managing <br /> Cases, Crimes, Detentions, and
            Reports.
          </p>
        </div>
      </div>


      {/* RIGHT SIDE LOGIN FORM */}
      <div className="flex w-full lg:w-1/2 items-center justify-center">

        <div className="w-[420px] p-10 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">

          <h2 className="text-3xl font-bold text-white mb-2">
            Welcome Back
          </h2>

          <p className="text-gray-400 mb-8">
            Login to access your dashboard
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* EMAIL */}
            <div className="flex flex-col space-y-2">
              <label className="text-sm text-gray-300">Email</label>

              <input
                type="email"
                placeholder="Enter your Email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                className="px-4 py-3 rounded-xl bg-black/40 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
            </div>


            {/* PASSWORD */}
            <div className="flex flex-col space-y-2">

              <label className="text-sm text-gray-300">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />

                <div
                  onClick={()=>setShowPassword(!showPassword)}
                  className="absolute right-4 top-3 cursor-pointer text-gray-400"
                >
                  {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                </div>

              </div>
            </div>


            {/* REMEMBER */}
            <div className="flex items-center justify-between text-sm">

              <label className="flex items-center gap-2 text-gray-400">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={()=>setRemember(!remember)}
                />
                Remember me
              </label>

            

            </div>


            {/* BUTTON */}
            <button
              type="submit"
              disabled={loginState.isLoading}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold text-white shadow-lg cursor-progress"
            >
              {loginState.isLoading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="text-center text-gray-500 text-xs mt-8">
            Police Secure System
          </p>

        </div>

      </div>

    </div>
  )
}