const getAccessToken = () => {
  const tokenString = sessionStorage.getItem("accessToken");
  if (!tokenString) return false;

  try {
    return JSON.parse(tokenString);
  } catch (error) {
    console.error("Error parsing access token:", error);
    return false;
  }
};

const sendError = (error) => {
  if (error.response) {
    const errMsg = error.response.data.message;
    throw new Error(errMsg);
  } else {
    throw error;
  }
};

const devServer = `http://localhost:4000`;
const liveServer = `https://server1.fireinvestingsignals.com`;

export { getAccessToken, sendError, devServer, liveServer };
