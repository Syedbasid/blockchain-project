import { ethers } from "ethers";
import Web3Modal from "web3modal";
import contractABI from "@/utils/contractABI.json";

const CONTRACT_ADDRESS = "0xYourSmartContractAddress"; // Replace with your deployed contract address

export const getEthereumContract = async () => {
  try {
    const web3Modal = new Web3Modal();
    const connection = await web3Modal.connect();
    const provider = new ethers.providers.Web3Provider(connection);
    const signer = provider.getSigner();
    const contract = new ethers.Contract(CONTRACT_ADDRESS, contractABI, signer);
    return contract;
  } catch (error) {
    console.error("Error connecting to smart contract:", error);
    return null;
  }
};

export const connectWallet = async () => {
  try {
    const web3Modal = new Web3Modal();
    await web3Modal.connect();
  } catch (error) {
    console.error("Wallet connection failed:", error);
  }
};