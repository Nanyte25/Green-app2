import { useState, useEffect } from 'react'

function getData(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback
  } catch {
    return fallback
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export default function App() {
  const [user, setUser] = useState(null)
  const [pins, setPins] = useState([])
  const [title, setTitle] = useState("")

  useEffect(() => {
    setPins(getData("pins", []))
    const savedUser = getData("user", null)
    setUser(savedUser)
  }, [])

  function login() {
    const email = prompt("Enter email")
    if (!email) return
    const newUser = { email, role: email.includes("admin") ? "admin" : "responder" }
    saveData("user", newUser)
    setUser(newUser)
  }

  function logout() {
    localStorage.removeItem("user")
    setUser(null)
  }

  function addPin() {
    if (!title.trim()) return
    const newPin = { id: Date.now(), title }
    const updated = [...pins, newPin]
    saveData("pins", updated)
    setPins(updated)
    setTitle("")
  }

  return (
    <div style={{ padding: 30, fontFamily: "system-ui" }}>
      <h1>Waterford Greenway Access (Static React PoC)</h1>

      {!user ? (
        <button onClick={login}>Login (demo)</button>
      ) : (
        <div>
          <p>
            Logged in as: <b>{user.email}</b> ({user.role})
          </p>
          <button onClick={logout}>Logout</button>
        </div>
      )}

      <hr />

      {user && (
        <div>
          <h3>Add Pin</h3>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Incident title"
          />
          <button onClick={addPin}>Save Pin</button>
        </div>
      )}

      <hr />

      <h3>Pins</h3>
      {pins.length === 0 && <p>No pins yet.</p>}
      {pins.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
          {p.title}
        </div>
      ))}
    </div>
  )
}