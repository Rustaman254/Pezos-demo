"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Lock, ChevronRight, ArrowLeft } from "lucide-react"
import { useAuth } from "@/components/auth-provider"

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const { login } = useAuth()
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        try {
            await login({ email, password })
            router.push("/dashboard")
        } catch (error) {
            console.error("Failed to login", error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] p-4 md:p-8 font-sans">
            <div className="w-full max-w-[1000px] grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl shadow-emerald-900/10 border border-gray-100">
                {/* Left side - Branding & Info */}
                <div className="hidden md:flex flex-col justify-between p-12 bg-[#003b2f] text-white relative overflow-hidden">
                    {/* Decorative elements */}
                    <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-[#3dfbe2] opacity-10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>

                    <Link href="/" className="flex items-center gap-2 group relative z-10 w-fit">
                        <div className="w-10 h-10 rounded-xl bg-[#3dfbe2] flex items-center justify-center transition-transform group-hover:rotate-12 duration-300 shadow-lg shadow-[#3dfbe2]/20">
                            <div className="w-5 h-5 bg-[#003b2f] rounded-md rotate-45" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">Pezos</span>
                    </Link>

                    <div className="relative z-10">
                        <h1 className="text-5xl font-bold mb-6 tracking-tight leading-[1.1]">
                            Welcome back to the <span className="text-[#3dfbe2]">future</span> of payments.
                        </h1>
                        <p className="text-xl text-emerald-50/80 max-w-md leading-relaxed">
                            Access your global wallet, send transfers, and manage your finances with Pezos ease.
                        </p>
                    </div>

                    <div className="flex gap-4 relative z-10">
                        <div className="w-12 h-1.5 bg-[#3dfbe2] rounded-full"></div>
                        <div className="w-4 h-1.5 bg-white/20 rounded-full"></div>
                        <div className="w-4 h-1.5 bg-white/20 rounded-full"></div>
                    </div>
                </div>

                {/* Right side - Form Card */}
                <div className="flex items-center justify-center p-8 md:p-12">
                    <div className="w-full max-w-sm space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <div className="space-y-2">
                            <Link href="/" className="inline-flex items-center text-sm font-bold text-[#003b2f] hover:gap-2 transition-all gap-1 mb-4">
                                <ArrowLeft className="w-4 h-4" />
                                Back to home
                            </Link>
                            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Sign In</h2>
                            <p className="text-gray-500 font-medium text-sm">
                                Enter your credentials to access your account
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-gray-400">Email Address</Label>
                                    <div className="relative group">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-[#003b2f] transition-colors" />
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="name@example.com"
                                            className="pl-10 h-12 bg-gray-50 border-gray-100 focus:bg-white focus:ring-[#003b2f] focus:border-[#003b2f] transition-all rounded-xl"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-gray-400">Password</Label>
                                        <Link href="#" className="text-xs font-bold text-[#003b2f] hover:underline">
                                            Forgot password?
                                        </Link>
                                    </div>
                                    <div className="relative group">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-[#003b2f] transition-colors" />
                                        <Input
                                            id="password"
                                            type="password"
                                            placeholder="••••••••"
                                            className="pl-10 h-12 bg-gray-50 border-gray-100 focus:bg-white focus:ring-[#003b2f] focus:border-[#003b2f] transition-all rounded-xl"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <Button 
                                type="submit" 
                                disabled={isLoading}
                                className="w-full h-12 bg-[#003b2f] text-white hover:bg-[#002a21] font-bold text-lg rounded-xl transition-all shadow-xl shadow-emerald-900/20 active:scale-[0.98] disabled:opacity-70"
                            >
                                {isLoading ? (
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        Sign In
                                        <ChevronRight className="w-5 h-5" />
                                    </span>
                                )}
                            </Button>

                            <div className="relative py-2">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t border-gray-100"></span>
                                </div>
                                <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-[0.2em] text-gray-400 bg-white px-3">
                                    Or login with
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <Button variant="outline" className="h-11 border-gray-100 hover:bg-gray-50 hover:border-gray-200 transition-all font-bold gap-2 rounded-xl text-gray-700">
                                    <img src="https://www.google.com/favicon.ico" className="w-4 h-4" alt="Google" />
                                    Google
                                </Button>
                                <Button variant="outline" className="h-11 border-gray-100 hover:bg-gray-50 hover:border-gray-200 transition-all font-bold gap-2 rounded-xl text-gray-700">
                                    <img src="https://www.apple.com/favicon.ico" className="w-4 h-4" alt="Apple" />
                                    Apple
                                </Button>
                            </div>

                            <p className="text-center text-sm font-medium text-gray-500 pt-4">
                                Don't have an account?{" "}
                                <Link href="/signup" className="text-[#003b2f] font-bold hover:underline">
                                    Create account
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
