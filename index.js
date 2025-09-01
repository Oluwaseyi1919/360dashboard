import { useEffect, useState } from 'react'
import AccessKeyScreen from '@/components/AccessKeyScreen'
import Dashboard from '@/components/Dashboard'

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gray-100">
      {showSplash ? (
        <h1 className="text-4xl font-bold animate-fadeIn">Welcome to AI 360°</h1>
      ) : !authenticated ? (
        <AccessKeyScreen onSuccess={() => setAuthenticated(true)} />
      ) : (
        <Dashboard onLogout={() => setAuthenticated(false)} />
      )}
    </div>
  )
}
