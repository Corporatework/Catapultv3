import axios from "axios";
import superjson from "superjson";
import { createTRPCClient, httpBatchLink } from "@trpc/client";

export const apiGwApi = axios.create({
    baseURL: `${process.env.APIGW_URL ?? "http://localhost:3000/api"}`,
    headers: {
        authorization: `Bearer 1741227687051GkXzr2gNIhHiulQ0GpAOWG4JiThloipPZgQcdXBXw21kRKslxKl8xoQsG9rWzzjwDNdYdPtyxBWqPTKgmJMg18wFTg3LUErRgWSw9El7zks9yucCxYSXXxyKw0Yvt0A6EkK8ON5ENCTUAyIMUqZl6DNG2TfvGDPyAUp1dezhByUVduqSS7jtXVnkRMN18fZqm9qDZHyK`,
    },
});
