"use client"

import { Button } from "@/components/ui/button"
import useAuthStore from "@/store/authStore"

export default function Navbar() {
  const { user, logout } = useAuthStore()

  return (
    <div className="h-16 bg-white border-b flex justify-between items-center px-6">
      <h1 className="text-xl font-bold">E-Commerce Admin</h1>

      <div className="flex items-center gap-4">
        <span>Hi, {user}</span>
        <Button variant="destructive" onClick={logout}>
          Logout
        </Button>
      </div>
    </div>
  )
}