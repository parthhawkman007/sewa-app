"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  AlertCircle,
  User,
  Building2,
  Shield,
  Check,
} from "lucide-react"
import { useAuth, getRedirectPath, type UserRole } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

const roles: { id: UserRole; label: string; description: string; icon: typeof User }[] = [
  {
    id: "citizen",
    label: "Citizen",
    description: "Request help and contribute to your community",
    icon: User,
  },
  {
    id: "ngo",
    label: "NGO / Volunteer",
    description: "Manage requests and allocate resources",
    icon: Building2,
  },
  {
    id: "admin",
    label: "Admin",
    description: "System administration (restricted)",
    icon: Shield,
  },
]

export default function SignupPage() {
  const [step, setStep] = useState<1 | 2>(1)
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    organization: "",
    phone: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { signup } = useAuth()
  const router = useRouter()

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role)
    setError("")
  }

  const handleNextStep = () => {
    if (!selectedRole) {
      setError("Please select a role to continue")
      return
    }
    setError("")
    setStep(2)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    setIsSubmitting(true)

    const success = await signup({
      email: formData.email,
      password: formData.password,
      name: formData.name,
      role: selectedRole!,
      organization: formData.organization || undefined,
      phone: formData.phone || undefined,
    })

    if (success) {
      router.push(getRedirectPath(selectedRole!))
    } else {
      setError("An account with this email already exists")
    }

    setIsSubmitting(false)
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-background to-primary/10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(62,178,165,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(218,175,62,0.1),transparent_50%)]" />
        
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-xl bg-primary/10 glow-primary">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">ResourceFlow</h1>
              <p className="text-sm text-muted-foreground">Smart Allocation Platform</p>
            </div>
          </div>

          <h2 className="text-4xl xl:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
            Join our global humanitarian network
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-md text-pretty">
            Whether you need help or want to help, ResourceFlow connects you with the right resources and people.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-accent/20">
                <Check className="h-4 w-4 text-accent" />
              </div>
              <span className="text-foreground">Request resources in emergencies</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-accent/20">
                <Check className="h-4 w-4 text-accent" />
              </div>
              <span className="text-foreground">Track your requests in real-time</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-accent/20">
                <Check className="h-4 w-4 text-accent" />
              </div>
              <span className="text-foreground">Connect with verified NGOs and volunteers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-primary/10 glow-primary">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">ResourceFlow</h1>
          </div>

          <div className="glass-card rounded-2xl p-8 animate-slide-up">
            {/* Progress indicator */}
            <div className="flex items-center gap-2 mb-6">
              <div className={cn(
                "flex-1 h-1 rounded-full transition-colors",
                step >= 1 ? "bg-primary" : "bg-secondary"
              )} />
              <div className={cn(
                "flex-1 h-1 rounded-full transition-colors",
                step >= 2 ? "bg-primary" : "bg-secondary"
              )} />
            </div>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {step === 1 ? "Choose your role" : "Create your account"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {step === 1
                  ? "Select how you want to use ResourceFlow"
                  : "Fill in your details to get started"}
              </p>
            </div>

            {step === 1 ? (
              /* Step 1: Role Selection */
              <div className="space-y-4">
                {roles.map((role) => {
                  const Icon = role.icon
                  const isSelected = selectedRole === role.id
                  const isAdmin = role.id === "admin"

                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => handleRoleSelect(role.id)}
                      disabled={isAdmin}
                      className={cn(
                        "w-full flex items-start gap-4 p-4 rounded-xl border-2 text-left transition-all",
                        isSelected
                          ? "border-primary bg-primary/10"
                          : "border-border/50 bg-secondary/20 hover:bg-secondary/40 hover:border-border",
                        isAdmin && "opacity-50 cursor-not-allowed"
                      )}
                    >
                      <div className={cn(
                        "p-3 rounded-lg shrink-0",
                        isSelected ? "bg-primary/20" : "bg-secondary/50"
                      )}>
                        <Icon className={cn(
                          "h-5 w-5",
                          isSelected ? "text-primary" : "text-muted-foreground"
                        )} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className={cn(
                            "font-medium",
                            isSelected ? "text-primary" : "text-foreground"
                          )}>
                            {role.label}
                          </p>
                          {isAdmin && (
                            <span className="text-[10px] px-2 py-0.5 rounded bg-destructive/20 text-destructive">
                              Restricted
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {role.description}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="p-1 rounded-full bg-primary shrink-0">
                          <Check className="h-3 w-3 text-primary-foreground" />
                        </div>
                      )}
                    </button>
                  )
                })}

                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 animate-slide-up">
                    <AlertCircle className="h-4 w-4 text-destructive shrink-0" />
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}

                <Button
                  onClick={handleNextStep}
                  className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 font-medium mt-4"
                >
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            ) : (
              /* Step 2: Account Details */
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium text-foreground">
                    Full Name
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-11 bg-secondary/30 border-border/50 focus:border-primary/50"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-foreground">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="h-11 bg-secondary/30 border-border/50 focus:border-primary/50"
                    required
                  />
                </div>

                {selectedRole === "ngo" && (
                  <div className="space-y-2">
                    <Label htmlFor="organization" className="text-sm font-medium text-foreground">
                      Organization Name
                    </Label>
                    <Input
                      id="organization"
                      type="text"
                      placeholder="Your NGO or Organization"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="h-11 bg-secondary/30 border-border/50 focus:border-primary/50"
                      required
                    />
                  </div>
                )}

                {selectedRole === "citizen" && (
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-sm font-medium text-foreground">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+1 555-0123"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="h-11 bg-secondary/30 border-border/50 focus:border-primary/50"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium text-foreground">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="h-11 bg-secondary/30 border-border/50 focus:border-primary/50 pr-12"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                    Confirm Password
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="h-11 bg-secondary/30 border-border/50 focus:border-primary/50"
                    required
                  />
                </div>

                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 animate-slide-up">
                    <AlertCircle className="h-4 w-4 text-destructive shrink-0" />
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1 h-11 border-border/50"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 h-11 bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <Spinner className="h-5 w-5" />
                    ) : (
                      <>
                        Create Account
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-primary hover:underline font-medium"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
