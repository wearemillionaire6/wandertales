"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"

interface Field {
  id: string
  label: string
  type: string
  placeholder?: string
}

interface SuccessLoginCardProps {
  title?: string
  description?: string
  fields: Field[]
  onChange: (id: string, value: string) => void
  onSubmit: () => Promise<boolean>
  successMessage?: string
  animationType?: "checkmark" | "color-shift" | "none" | "confetti" | "personalized-emoji"
  formValues?: Record<string, string>
}

export default function SuccessLoginCard({
  title = "Sign In",
  description = "Enter your details to continue",
  fields,
  onChange,
  onSubmit,
  successMessage = "Login Successful!",
  animationType = "checkmark",
  formValues,
}: SuccessLoginCardProps) {
  const [loading, setLoading] = React.useState(false)
  const [success, setSuccess] = React.useState(false)

  const handleSubmit = async () => {
    setLoading(true)
    const result = await onSubmit()
    setLoading(false)
    if (result) setSuccess(true)
  }

  // Generate a personalized emoji based on name or role
  const getPersonalizedEmoji = () => {
    if (!formValues) return "🧭"
    const role = (formValues.role || "").toLowerCase()
    const name = (formValues.name || "").toLowerCase()

    if (role.includes("develop") || role.includes("software") || role.includes("engineer") || role.includes("coder") || role.includes("programmer")) {
      return "💻"
    }
    if (role.includes("design") || role.includes("art") || role.includes("creative") || role.includes("paint")) {
      return "🎨"
    }
    if (role.includes("manage") || role.includes("lead") || role.includes("director") || role.includes("boss")) {
      return "👔"
    }
    if (role.includes("write") || role.includes("journal") || role.includes("edit") || role.includes("author")) {
      return "✍️"
    }
    if (role.includes("photograph") || role.includes("camera") || role.includes("video") || role.includes("shoot")) {
      return "📷"
    }
    if (role.includes("stud") || role.includes("learn") || role.includes("school")) {
      return "📚"
    }

    // Default travel theme emojis based on character sum of name
    const travelEmojis = ["🧭", "✈️", "⛰️", "🏖️", "🌴", "🗺️", "🥾", "🌍", "⛺", "🌅"]
    const charSum = name.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0)
    return travelEmojis[charSum % travelEmojis.length]
  }

  return (
    <motion.div
      className="relative w-full max-w-md bg-white/20 dark:bg-black/35 backdrop-blur-xl border border-white/30 dark:border-white/10 rounded-2xl shadow-2xl p-8 flex flex-col gap-6"
      animate={
        success && animationType === "color-shift"
          ? { backgroundColor: "rgba(209, 250, 229, 0.4)" } // translucent green
          : {}
      }
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-3xl font-semibold text-center text-gray-900 dark:text-gray-100 leading-tight">
        {success 
          ? (formValues?.name ? `Welcome, ${formValues.name}!` : successMessage)
          : title}
      </h2>
      <p className="text-center text-gray-600 dark:text-gray-300">
        {!success ? description : "Your WanderTales chronicle member account has been successfully initialized."}
      </p>

      <AnimatePresence>
        {!success && (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-4"
          >
            {fields.map((field) => (
              <div key={field.id} className="space-y-1">
                <Label htmlFor={field.id} className="text-gray-800 dark:text-gray-200">{field.label}</Label>
                <Input
                  id={field.id}
                  type={field.type}
                  placeholder={field.placeholder}
                  onChange={(e) => onChange(field.id, e.target.value)}
                  className="bg-white/40 dark:bg-black/20 border-white/40 dark:border-white/10 text-gray-900 dark:text-white placeholder:text-gray-500/70"
                />
              </div>
            ))}
            <Button
              className="mt-4 w-full bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-colors"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Processing..." : "Submit"}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Animation with Personalized Emoji */}
      {success && (
        <motion.div
          key="personalized-emoji"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
          className="flex flex-col items-center justify-center gap-4 mt-2"
        >
          <span className="text-7xl select-none filter drop-shadow-md animate-bounce pt-2 pb-2">
            {getPersonalizedEmoji()}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-gray-500 dark:text-gray-400">
            Chronicle Passport Active
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}
