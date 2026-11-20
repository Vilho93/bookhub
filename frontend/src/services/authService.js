const API_URL = "http://localhost:3000/api/auth";

const register = async (userData) => {

  const response = await fetch(
    `${API_URL}/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(userData)
    }
  );

  return response.json();
};

export default {
  register
};