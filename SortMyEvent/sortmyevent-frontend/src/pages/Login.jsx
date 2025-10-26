import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const schema = z.object({
  username: z.string().min(3),
  password: z.string().min(8),
});

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm({ resolver: zodResolver(schema) });

  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (values) => {
    const loggedInUser = await login(values.username, values.password);

    switch (loggedInUser.role) {
      case "CUSTOMER":
        navigate("/customer/dashboard");
        break;
      case "VENDOR":
        navigate("/vendor/dashboard");
        break;
      case "ADMIN":
        navigate("/admin/dashboard");
        break;
      default:
        navigate("/dashboard");
    }
  };

  return (
    <div className="container-px py-12 max-w-md">
      <h1 className="text-2xl font-semibold">Login</h1>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        
        {/* Username */}
        <div>
          <label className="block text-sm mb-1">Username</label>
          <input className="input" {...register("username")} />
          {errors.username && (
            <p className="error">{errors.username.message}</p>
          )}
        </div>

        {/* Password with eye toggle */}
        <div>
          <label className="block text-sm mb-1">Password</label>
          <div className="relative">
            <input
              className="input pr-12"
              type={showPassword ? "text" : "password"}
              {...register("password")}
            />
            <div
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-blue-500 cursor-pointer select-none transition-colors duration-150"
              onMouseDown={(e) => e.preventDefault()} // prevent losing focus
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>
          {errors.password && (
            <p className="error">{errors.password.message}</p>
          )}
        </div>

        {/* Submit */}
        <button disabled={isSubmitting} className="btn-primary w-full">
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
