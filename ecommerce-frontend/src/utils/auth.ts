import { auth } from "../firebase";

export const prepareAuthHeaders = async (headers: Headers) => {
  const user = auth.currentUser;

  if (user) {
    const token = await user.getIdToken();
    headers.set("Authorization", `Bearer ${token}`);
  }

  return headers;
};
