import { useState, useEffect } from 'react'

export default function AccessKeyScreen({ onSuccess }) {
  const [key, setKey] = useState('')
  const [remember, setRemember] = useState(false)

  useEffect(() => {
    const savedKey = localStorage.getItem('accessKey')
    if (savedKey) setKey(savedKey)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (key === '777111') {
      if (remember) localStorage.setItem('accessKey', key)
      onSuccess()
    } else {
      alert('Invalid key')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Enter Access Key</h2>
      <input
        type="password"
        value={key}
        onChange={(e) => setKey(e.target.value)}
        className="w-full p-2 border rounded mb-3"
      />
      <label className="flex items-center mb-3">
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
          className="mr-2"
        />
        Remember device
      </label>
      <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
        Submit
      </button>
    </form>
  )
}
