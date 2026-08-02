export const getMe = async () => {
  try {
    const response = await fetch("http://localhost:5000/api/auth/me", {
      method: "GET",
      credentials: "include",
    });

    if (!response.ok) return null;

    const data = await response.json();

    return data;
  } catch (error) {
    console.log("Error in getUser service : ", error);
  }
};
