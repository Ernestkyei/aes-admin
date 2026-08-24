import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from 'react-hot-toast'; 
import { GraduationCap, Lock, Mail, Eye, EyeOff, ArrowRight, ShieldCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import authService from "@/services/authService.js";

export default function Login() {
  const navigate = useNavigate(); 
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate fields
    if (!email || !password) {
      toast.error("Please enter both your email and password."); 
      return;
    }
    
    setError("");
    setLoading(true);

    try {
      // Add a small delay before making the request
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const response = await authService.adminLogin({ email, password });
      
      if (response.success) {
        toast.success('Welcome back, Admin! 🎉');
        setTimeout(() => {
          navigate('/admin/dashboard'); 
        }, 1000);
      } else {
        toast.error(response.message || "Login failed. Please try again."); 
      }
    } catch (err: any) {
      toast.error(err.message || "Login failed. Please check your credentials."); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#14181F] flex-col items-center justify-center p-8 xl:p-12 text-white min-h-[200px]">
        <div className="w-full max-w-[420px] text-center">
          <div className="flex items-center justify-center gap-2.5 mb-12">
            <GraduationCap className="h-6 w-6 text-[#B8863B]" />
            <span className="text-xg font-semibold">AdMISSION REGISTRY</span>
          </div>

          <div className="text-xs text-[#B8863B] tracking-widest mb-4 font-medium">
            ADMIN PORTAL
          </div>
          <div className="text-2xl xl:text-[30px] font-semibold leading-tight mb-4">
            The registrar's desk, digitized.
          </div>
          <div className="text-sm text-[#9AA4B1] leading-relaxed">
            Review applications, manage decisions, and keep a full record of every action all from one place.
          </div>

          <div className="flex items-center justify-center gap-2 text-[11.5px] text-[#6B7684] mt-12">
            <ShieldCheck className="h-3.5 w-3.5" />
            Access is restricted to authorized registry staff.
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="w-full lg:w-1/2 bg-[#F7F8FA] flex items-center justify-center p-6 sm:p-8 md:p-10 min-h-screen lg:min-h-0">
        <div className="w-full max-w-[400px] mx-auto">
          <div className="lg:hidden mb-8 text-center">
            <div className="flex items-center justify-center gap-2.5 mb-4">
              <GraduationCap className="h-6 w-6 text-[#B8863B]" />
              <span className="text-xl font-semibold text-[#14181F]">Admissions Registry</span>
            </div>
            <div className="text-xs text-[#B8863B] tracking-widest mb-2 font-medium">
              ADMIN PORTAL
            </div>
            <h1 className="text-2xl font-semibold text-[#1A1E24]">
              The registrar's desk, digitized.
            </h1>
          </div>

          <div className="text-2xl font-semibold text-[#1A1E24] mb-1.5">
            Sign in
          </div>
          <div className="text-sm text-[#5C6B7A] mb-6 sm:mb-8">
            Enter your registrar credentials to continue.
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs text-[#5C6B7A] font-medium">
                Email address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9AA4B1]" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => { 
                    setEmail(e.target.value); 
                    setError(""); 
                  }}
                  placeholder="admin@registry.edu.gh"
                  className={`pl-10 ${
                    error && !email 
                      ? "border-red-500 focus-visible:ring-red-500" 
                      : ""
                  }`}
                  disabled={loading}
                  autoFocus
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-xs text-[#5C6B7A] font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#9AA4B1]" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => { 
                    setPassword(e.target.value); 
                    setError(""); 
                  }}
                  placeholder="••••••••"
                  className={`pl-10 pr-10 ${
                    error && !password 
                      ? "border-red-400 focus-visible:ring-red-400" 
                      : ""
                  }`}
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9AA4B1] hover:text-[#6B7684] transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-500">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1F3A5F] hover:bg-[#1F3A5F]/90 text-white"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Signing in…
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight className="h-4 w-4 ml-2" />
                </>
              )}
            </Button>

            <div className="text-center text-[10.5px] text-[#C7CDD6] pt-4 font-medium">
              Registrar access only · Not for applicant use
            </div>
          </form>

          <div className="lg:hidden mt-6 pt-4 border-t border-[#E4E7EB] text-center">
            <div className="flex items-center justify-center gap-2 text-[11.5px] text-[#6B7684]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Access is restricted to authorized registry staff.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}