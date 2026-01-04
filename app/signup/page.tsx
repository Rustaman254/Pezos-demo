"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Lock, User, ChevronRight, ArrowLeft } from "lucide-react"
import { useAuth } from "@/components/auth-provider"

export default function SignupPage() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const { signup } = useAuth()
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        try {
            await signup({ name, email, password })
            router.push("/dashboard")
        } catch (error) {
            console.error("Failed to sign up", error)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA] p-4 md:p-8 font-sans">
            <div className="w-full max-w-[1000px] grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl shadow-emerald-900/10 border border-gray-100">
                {/* Left side - Branding & Info */}
                <div className="hidden md:flex flex-col justify-between p-12 bg-[#003b2f] text-white relative overflow-hidden order-last md:order-first">
                    {/* Decorative elements */}
                    <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-[#dfff4f] opacity-10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>

                    <Link href="/" className="flex items-center gap-2 group relative z-10 w-fit">
                        <div className="w-10 h-10 rounded-xl bg-[#dfff4f] flex items-center justify-center transition-transform group-hover:rotate-12 duration-300 shadow-lg shadow-[#dfff4f]/20">
                            <div className="w-5 h-5 bg-[#003b2f] rounded-md rotate-45" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">Pezos</span>
                    </Link>

                    <div className="relative z-10">
                        <h1 className="text-5xl font-bold mb-6 tracking-tight leading-[1.1]">
                            Join the <span className="text-[#dfff4f]">revolution</span> in African finance.
                        </h1>
                        <p className="text-xl text-emerald-50/80 max-w-md leading-relaxed">
                            Create your account in seconds and start sending money across borders with just a message.
                        </p>
                    </div>

                    <div className="flex gap-4 relative z-10">
                        <div className="w-4 h-1.5 bg-white/20 rounded-full"></div>
                        <div className="w-12 h-1.5 bg-[#dfff4f] rounded-full"></div>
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
                            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Create Account</h2>
                            <p className="text-gray-500 font-medium text-sm">
                                Join Pezos and start moving money faster
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-gray-400">Full Name</Label>
                                    <div className="relative group">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-[#003b2f] transition-colors" />
                                        <Input
                                            id="name"
                                            type="text"
                                            placeholder="John Doe"
                                            className="pl-10 h-12 bg-gray-50 border-gray-100 focus:bg-white focus:ring-[#003b2f] focus:border-[#003b2f] transition-all rounded-xl"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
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
                                    <Label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-gray-400">Password</Label>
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

                            <p className="text-xs text-gray-400 font-medium leading-relaxed">
                                By signing up, you agree to our{" "}
                                <Link href="#" className="text-[#003b2f] font-bold hover:underline tracking-tight">Terms</Link> and{" "}
                                <Link href="#" className="text-[#003b2f] font-bold hover:underline tracking-tight">Privacy Policy</Link>.
                            </p>

                            <Button
                                type="submit"
                                disabled={isLoading}
                                className="w-full h-12 bg-[#003b2f] text-white hover:bg-[#002a21] font-bold text-lg rounded-xl transition-all shadow-xl shadow-emerald-900/20 active:scale-[0.98] disabled:opacity-70"
                            >
                                {isLoading ? (
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        Get Started
                                        <ChevronRight className="w-5 h-5" />
                                    </span>
                                )}
                            </Button>

                            <p className="text-center text-sm font-medium text-gray-500 pt-4">
                                Already have an account?{" "}
                                <Link href="/login" className="text-[#003b2f] font-bold hover:underline">
                                    Log in
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
