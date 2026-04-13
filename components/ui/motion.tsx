"use client"

import { motion, HTMLMotionProps } from "framer-motion"
import { forwardRef } from "react"

// Motion wrapper for cards with hover effects
export const MotionCard = forwardRef<
  HTMLDivElement,
  HTMLMotionProps<"div">
>(({ className, ...props }, ref) => (
  <motion.div
    ref={ref}
    className={className}
    whileHover={{
      y: -2,
      transition: { duration: 0.2, ease: "easeOut" }
    }}
    whileTap={{ scale: 0.98 }}
    {...props}
  />
))

MotionCard.displayName = "MotionCard"

// Motion wrapper for buttons with micro-interactions
export const MotionButton = forwardRef<
  HTMLButtonElement,
  HTMLMotionProps<"button">
>(({ className, ...props }, ref) => (
  <motion.button
    ref={ref}
    className={className}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    transition={{ duration: 0.15 }}
    {...props}
  />
))

MotionButton.displayName = "MotionButton"

// Page transition wrapper
export const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
  >
    {children}
  </motion.div>
)

// Modal animation wrapper
export const ModalTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.2, ease: "easeOut" }}
  >
    {children}
  </motion.div>
)

// Stagger animation for lists
export const StaggerContainer = ({ children, staggerDelay = 0.1 }: {
  children: React.ReactNode
  staggerDelay?: number
}) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={{
      hidden: {},
      visible: {
        transition: {
          staggerChildren: staggerDelay
        }
      }
    }}
  >
    {children}
  </motion.div>
)

export const StaggerItem = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20 },
      visible: { opacity: 1, y: 0 }
    }}
    transition={{ duration: 0.3, ease: "easeOut" }}
  >
    {children}
  </motion.div>
)

// Loading animation
export const LoadingSpinner = ({ size = "md" }: { size?: "sm" | "md" | "lg" }) => {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8"
  }

  return (
    <motion.div
      className={`${sizeClasses[size]} border-2 border-primary/20 border-t-primary rounded-full`}
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    />
  )
}

// Pulse animation for loading states
export const PulseLoader = ({ className }: { className?: string }) => (
  <motion.div
    className={className}
    animate={{
      opacity: [0.5, 1, 0.5],
      scale: [0.98, 1, 0.98]
    }}
    transition={{
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut"
    }}
  />
)

// Success animation
export const SuccessAnimation = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    transition={{
      type: "spring",
      stiffness: 300,
      damping: 20
    }}
  >
    {children}
  </motion.div>
)