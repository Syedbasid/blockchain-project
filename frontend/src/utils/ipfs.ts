import axios from "axios";

const INFURA_PROJECT_ID = "your-infura-project-id";
const INFURA_PROJECT_SECRET = "your-infura-secret";
const INFURA_ENDPOINT = "https://ipfs.infura.io:5001/api/v0/add";

export const uploadToIPFS = async (file: File) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post(INFURA_ENDPOINT, formData, {
      auth: {
        username: INFURA_PROJECT_ID,
        password: INFURA_PROJECT_SECRET,
      },
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data.Hash; // CID of the uploaded file
  } catch (error) {
    console.error("IPFS upload failed:", error);
    return null;
  }
};