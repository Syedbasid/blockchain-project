import Web3 from "web3";
import contractABI from "../contracts/EduBlock.json"; // Import the compiled smart contract ABI
import { create } from "ipfs-http-client";

// Infura project details (Replace with your own credentials)
const INFURA_PROJECT_ID = "your-infura-project-id";
const INFURA_PROJECT_SECRET = "your-infura-project-secret";
const INFURA_ENDPOINT = `https://ipfs.infura.io:5001/api/v0`;

// Ethereum contract details
const CONTRACT_ADDRESS = "your-smart-contract-address";

// Connect to IPFS
const ipfs = create({
    host: "ipfs.infura.io",
    port: 5001,
    protocol: "https",
    headers: {
        authorization: "Basic " + btoa(INFURA_PROJECT_ID + ":" + INFURA_PROJECT_SECRET),
    },
});

// Connect to Web3
let web3;
if (typeof window !== "undefined" && window.ethereum) {
    web3 = new Web3(window.ethereum);
} else {
    web3 = new Web3(new Web3.providers.HttpProvider("https://sepolia.infura.io/v3/your-infura-api-key"));
}

// Load Smart Contract
const getContract = async () => {
    const accounts = await web3.eth.getAccounts();
    return new web3.eth.Contract(contractABI.abi, CONTRACT_ADDRESS, { from: accounts[0] });
};

// Upload file to IPFS
export const uploadToIPFS = async (file) => {
    try {
        const added = await ipfs.add(file);
        return added.path; // Returns IPFS hash
    } catch (error) {
        console.error("IPFS Upload Error:", error);
        throw error;
    }
};

// Add education record to blockchain
export const addRecord = async (studentName, course, fileHash) => {
    try {
        const contract = await getContract();
        const accounts = await web3.eth.getAccounts();
        await contract.methods.addRecord(studentName, course, fileHash).send({ from: accounts[0] });
        return true;
    } catch (error) {
        console.error("Blockchain Add Record Error:", error);
        throw error;
    }
};

// Get all records from blockchain
export const getRecords = async () => {
    try {
        const contract = await getContract();
        return await contract.methods.getAllRecords().call();
    } catch (error) {
        console.error("Blockchain Fetch Records Error:", error);
        throw error;
    }
};

// Verify a record using its IPFS hash
export const verifyRecord = async (fileHash) => {
    try {
        const contract = await getContract();
        return await contract.methods.verifyRecord(fileHash).call();
    } catch (error) {
        console.error("Blockchain Verify Record Error:", error);
        throw error;
    }
};
