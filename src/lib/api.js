import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

/**
 * Register a new business account.
 * No password at registration — user sets it after admin approval via email link.
 */
export async function registerBusiness(data) {
  const payload = {
    companyName: data.companyName.trim(),
    firstName: data.firstName.trim(),
    lastName: data.lastName.trim(),
    email: data.email.trim().toLowerCase(),
  };

  if (data.crn) {
    payload.crn = data.crn.trim();
  }

  if (data.phone) {
    payload.phone = data.phone;
  }

  if (data.country) {
    payload.country = data.country;
  }

  if (data.note) {
    payload.note = data.note.trim();
  }

  const response = await api.post("/auth/register", payload);
  return response.data;
}

export default api;
