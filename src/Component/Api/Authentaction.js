export const register = async (name, email, password,role) => {
  try {
    const res = await fetch('http://localhost:3000/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        password,
        role
      })
    })

    const data = await res.json()

    if (!res.ok) {
      return {
        success: false,
        message: data.error
      }
    }

    return {
      success: true,
      data
    }

  } catch (err) {
    return {
      success: false,
      message: err.message
    }
  }
}


export const login = async (email, password) => {
  try {
    const res = await fetch("http://localhost:3000/auth/login", {
      method: 'POST',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    })

    const data = await res.json()

    if (!res.ok) {
      throw new Error(data.error)
    }

    return data

  } catch (error) {
    console.error("Login error:", error.message)
  }
}