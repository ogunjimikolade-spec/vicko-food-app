"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("test@foodhub.com")
  const [password, setPassword] = useState("123456")
  const [error, setError] = useState("")

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    })
    if (res?.error) {
      setError("Invalid email or password")
    } else {
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: "60px auto", padding: 20 }}>
      <h1 style={{ fontSize: 28, fontWeight: "bold", textAlign: "center" }}>Welcome back</h1>
      <p style={{ textAlign: "center", color: "#666" }}>Sign in to your account</p>

      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
        <label>Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: 12, border: "1px solid #ccc", borderRadius: 8 }}
        />
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: 12, border: "1px solid #ccc", borderRadius: 8 }}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" style={{ padding: 12, background: "black", color: "white", borderRadius: 8 }}>
          Sign in
        </button>

        <div style={{ textAlign: "center", color: "#999" }}>or</div>

        <button
          type="button"
          onClick={() => signIn("google", { callbackUrl: "/" })}
          style={{ padding: 12, background: "white", color: "black", border: "1px solid #ccc", borderRadius: 8 }}
        >
          Continue with Google
        </button>
      </form>
    </div>
  )
}
