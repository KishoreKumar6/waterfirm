export const PUBLIC_ENDPOINT = process.env.NEXT_PUBLIC_API_ENDPOINT;

export const TOKEN_KEY = "water-firm";

export const getHeaders = (token) => ({
  "X-App-Id": 2,
  Authorization: `Bearer ${token}`,
});

export const pathName = {
  tenantHome: "/tenant-home",
  analytics: "/tenant/analytics",
  custom: "/tenant/custom-profile",
  invoice: "/tenant/invoice",
  family: "/tenant/familyManagement",
  Knowledge: "/tenant/knowledge-hub",
  userProfile: "/user-profile",
  notification: "/notifications",
  login: "/login",
};

export const monthNameChart = {
  monthNameFull: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  monthNameHalf: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "July",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
};
