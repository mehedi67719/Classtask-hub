export const loginuser = async (email) => {
  try {
    const res = await fetch(`http://localhost:3000/user?email=${email}`, {
      method: "GET",
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "Failed to fetch user");
    }

    return data.user;

  } catch (error) {
    console.error("Login user error:", error.message);
    return null;
  }
};