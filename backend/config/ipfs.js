import { create } from "ipfs-http-client";
import dotenv from "dotenv";
dotenv.config();

const auth =
    "Basic " +
    Buffer.from(process.env.INFURA_PROJECT_ID + ":" + process.env.INFURA_PROJECT_SECRET).toString("base64");

const ipfs = create({
    host: "ipfs.infura.io",
    port: 5001,
    protocol: "https",
    headers: {
        authorization: auth,
    },
});

export default ipfs;
