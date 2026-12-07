const API_URL = `${import.meta.env.VITE_API_URL}/auth`;

const register = async (userData) => {
  const response = await fetch(
    `${API_URL}/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || "Rekisteröityminen epäonnistui"
    );
  }

  return data;
};

const login = async (credentials) => {

  const response = await fetch(
    `${API_URL}/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(credentials),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || "Kirjautuminen epäonnistui"
    );
  }

  return data;
};

export default {
  register,
  login,
};