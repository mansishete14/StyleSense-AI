
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 60000,
});

const getAuthConfig = () => {
  const token = localStorage.getItem("stylesense_token");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// AI Stylist API
export const analyzeOutfit = async (
  imageFile,
  occasion,
  style,
  season
) => {
  const formData = new FormData();

  formData.append("file", imageFile);
  formData.append("occasion", occasion);
  formData.append("style", style);
  formData.append("season", season);

  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/upload-outfit",
      formData,
      { timeout: 60000 }
    );

    return response.data;
  } catch (error) {
    console.error(
      "Outfit analysis failed:",
      error.response?.data || error.message
    );
    throw error;
  }
};

// Get saved outfits
export const getSavedOutfits = async () => {
  const response = await API.get("/outfits", getAuthConfig());
  return response.data;
};

// Save an outfit
export const saveOutfit = async (outfitData) => {
  const response = await API.post(
    "/outfits",
    outfitData,
    getAuthConfig()
  );
  return response.data;
};

// Toggle favourite
export const toggleOutfitFavorite = async (id) => {
  const response = await API.patch(
    `/outfits/${id}/favorite`,
    {},
    getAuthConfig()
  );
  return response.data;
};

// Delete an outfit
export const deleteSavedOutfit = async (id) => {
  const response = await API.delete(
    `/outfits/${id}`,
    getAuthConfig()
  );
  return response.data;
};

export default API;
