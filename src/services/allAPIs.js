import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

export const fetchDomainsAPI = async () => {
    return await commonAPI("GET", `${serverURL}/domains`, "");
};

export const fetchInternshipsAPI = async (streamId) => {
    return await commonAPI("GET", `${serverURL}/internships?page=1&limit=10&sort=-createdAt&category=${streamId}`, "");
};
