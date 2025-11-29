export const PUBLIC_ENDPOINT = process.env.NEXT_PUBLIC_API_ENDPOINT;

export const TOKEN_KEY = "water-firm";

export const getHeaders = (token) => ({
  "X-App-Id": 2,
  Authorization: `Bearer ${token}`,
});
