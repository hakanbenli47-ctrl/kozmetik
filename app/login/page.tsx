"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import { useRouter } from "next/navigation"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const girisYap = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      alert("Giriş hatalı")
    } else {
      router.push("/admin")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f5f4]">

      <div className="bg-white p-8 rounded-2xl shadow w-full max-w-sm space-y-4">

        <h1 className="text-xl font-semibold text-center text-black">Admin Giriş</h1>

       <input
  placeholder="Email"
  onChange={(e) => setEmail(e.target.value)}
  className="w-full border border-zinc-400 bg-white text-zinc-900 placeholder:text-zinc-500 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600 transition"
/>

<input
  type="password"
  placeholder="Şifre"
  onChange={(e) => setPassword(e.target.value)}
  className="w-full border border-zinc-400 bg-white text-zinc-900 placeholder:text-zinc-500 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-green-600 transition"
/>
        <button
          onClick={girisYap}
          className="w-full bg-green-600 text-white py-3 rounded-xl"
        >
          Giriş Yap
        </button>

      </div>

    </div>
  )
}