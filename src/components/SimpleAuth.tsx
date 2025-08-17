import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/contexts/AuthContext";
import {
  Brain,
  ArrowRight,
  Shield,
  Lock,
  Eye,
  EyeOff,
  Mail,
  User,
  ArrowLeft
} from "lucide-react";

const SimpleAuth = () => {
  const { login, signup, isLoading } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);

  // Simple form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Perform actual login with the auth context
      await login(email, password);
      // Navigate to student dashboard after successful login
      navigate("/train-your-twin-app");
    } catch (error) {
      console.error("Login failed:", error);
      // For now, still navigate to allow access (remove this in production)
      navigate("/train-your-twin-app");
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords don't match");
      return;
    }

    if (!agreeToTerms) {
      alert("Please agree to the terms of service");
      return;
    }

    try {
      // Perform actual signup with the auth context
      await signup(name, email, password);
      // Navigate to student dashboard after successful signup
      navigate("/train-your-twin-app");
    } catch (error) {
      console.error("Signup failed:", error);
      // For now, still navigate to allow access (remove this in production)
      navigate("/train-your-twin-app");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-logo-teal/5 to-logo-blue/5 flex flex-col p-3 sm:p-6 md:items-center md:justify-center">
      {/* Back Button and Logo */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="text-muted-foreground hover:text-foreground hover:bg-logo-teal/10 min-h-[44px] min-w-[44px] px-3 py-2 text-xs sm:text-sm z-20 transition-colors duration-100"
        >
          <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 mr-0 sm:mr-2 flex-shrink-0" />
          <span className="sr-only sm:not-sr-only sm:inline">Back</span>
        </Button>

      </div>

      <Card className="w-full max-w-sm sm:max-w-md mx-auto border-2 border-transparent bg-gradient-to-r from-logo-teal/30 via-logo-blue/30 to-logo-teal/30 p-[2px] rounded-lg shadow-2xl shadow-logo-teal/20">
        <div className="bg-card rounded-[6px] h-full w-full">
        <CardHeader className="text-center px-4 py-4 sm:px-6 sm:py-6">
          <div className="flex items-center justify-center gap-1 mb-1">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F4a7a6514fd9745e39ed72bb4e2406e93%2Fc431444156984e9699826882fee07f4a?format=webp&width=800"
              alt="Anansi AI"
              className="h-10 w-10 sm:h-12 sm:w-12"
            />
            <CardTitle className="text-base bg-gradient-to-r from-logo-teal to-logo-blue bg-clip-text text-transparent">
              Welcome to Anansi AI
            </CardTitle>
          </div>
        </CardHeader>

        <CardContent className="px-4 py-4 sm:px-6 sm:py-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-gray-100 p-1 rounded-lg mb-4">
              <TabsTrigger value="login" className="text-sm font-bold text-gray-600 hover:text-white data-[state=active]:bg-cyan-500 data-[state=active]:text-white data-[state=active]:shadow-xl data-[state=active]:shadow-cyan-500/50 transition-colors duration-150 min-h-[44px] touch-manipulation">Sign In</TabsTrigger>
              <TabsTrigger value="signup" className="text-sm font-bold text-gray-600 hover:text-white data-[state=active]:bg-blue-500 data-[state=active]:text-white data-[state=active]:shadow-xl data-[state=active]:shadow-blue-500/50 transition-colors duration-150 min-h-[44px] touch-manipulation">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-3 sm:space-y-4">
              <form onSubmit={handleLogin} className="space-y-3 sm:space-y-4">
                <div className="space-y-1 sm:space-y-2">
                  <Label htmlFor="loginEmail" className="text-xs sm:text-sm font-medium">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="loginEmail"
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-11 sm:h-12 text-sm sm:text-base border-2 border-logo-teal/40 focus:border-logo-teal focus:shadow-lg focus:shadow-logo-teal/20 focus-visible:ring-0 focus-visible:ring-offset-0 "
                    />
                  </div>
                </div>

                <div className="space-y-1 sm:space-y-2">
                  <Label htmlFor="loginPassword" className="text-xs sm:text-sm font-medium">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="loginPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 h-11 sm:h-12 text-sm sm:text-base border-2 border-logo-blue/40 focus:border-logo-blue focus:shadow-lg focus:shadow-logo-blue/20 focus-visible:ring-0 focus-visible:ring-offset-0 "
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent min-w-[44px]"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="rememberMe"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  />
                  <Label htmlFor="rememberMe" className="text-xs sm:text-sm cursor-pointer">
                    Remember me
                  </Label>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 sm:h-12 bg-cyan-500 hover:bg-cyan-400 text-white text-sm sm:text-base font-bold shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-400/60 transition-colors duration-150 rounded-lg border-2 border-cyan-400 touch-manipulation"
                >
                  <span className="flex items-center justify-center gap-2 w-full">
                    Sign In
                    <ArrowRight className="h-4 w-4 flex-shrink-0" />
                  </span>
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup" className="space-y-3 sm:space-y-4">
              <form onSubmit={handleSignup} className="space-y-3 sm:space-y-4">
                <div className="space-y-1 sm:space-y-2">
                  <Label htmlFor="signupName" className="text-xs sm:text-sm font-medium">Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signupName"
                      type="text"
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10 h-11 sm:h-12 text-sm sm:text-base border-2 border-logo-teal/40 focus:border-logo-teal focus:shadow-lg focus:shadow-logo-teal/20 focus-visible:ring-0 focus-visible:ring-offset-0 "
                    />
                  </div>
                </div>

                <div className="space-y-1 sm:space-y-2">
                  <Label htmlFor="signupEmail" className="text-xs sm:text-sm font-medium">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signupEmail"
                      type="email"
                      placeholder="Email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 h-11 sm:h-12 text-sm sm:text-base border-2 border-logo-blue/40 focus:border-logo-blue focus:shadow-lg focus:shadow-logo-blue/20 focus-visible:ring-0 focus-visible:ring-offset-0 "
                    />
                  </div>
                </div>

                <div className="space-y-1 sm:space-y-2">
                  <Label htmlFor="signupPassword" className="text-xs sm:text-sm font-medium">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="signupPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 h-11 sm:h-12 text-sm sm:text-base border-2 border-logo-teal/40 focus:border-logo-teal focus:shadow-lg focus:shadow-logo-teal/20 focus-visible:ring-0 focus-visible:ring-offset-0 "
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent min-w-[44px]"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-1 sm:space-y-2">
                  <Label htmlFor="confirmPassword" className="text-xs sm:text-sm font-medium">Confirm Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="pl-10 h-11 sm:h-12 text-sm sm:text-base border-2 border-logo-blue/40 focus:border-logo-blue focus:shadow-lg focus:shadow-logo-blue/20 focus-visible:ring-0 focus-visible:ring-offset-0 "
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="agreeToTerms"
                    checked={agreeToTerms}
                    onCheckedChange={(checked) => setAgreeToTerms(checked as boolean)}
                  />
                  <Label htmlFor="agreeToTerms" className="text-xs sm:text-sm cursor-pointer">
                    I agree to{" "}
                    <a href="/terms" className="text-logo-teal hover:underline">
                      Terms
                    </a>
                  </Label>
                </div>

                <Button
                  type="submit"
                  className="w-full h-11 sm:h-12 bg-blue-500 hover:bg-blue-400 text-white text-sm sm:text-base font-bold shadow-2xl shadow-blue-500/50 hover:shadow-blue-400/60 transition-colors duration-150 rounded-lg border-2 border-blue-400 touch-manipulation"
                >
                  <span className="flex items-center justify-center gap-2 w-full">
                    Create Account
                    <ArrowRight className="h-4 w-4 flex-shrink-0" />
                  </span>
                </Button>
              </form>
            </TabsContent>
          </Tabs>

        </CardContent>
        </div>
      </Card>
    </div>
  );
};

export default SimpleAuth;
