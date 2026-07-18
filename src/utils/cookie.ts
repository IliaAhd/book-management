export const cookieUtils = {
  set: (name: string, value: string, days: number = 90) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);

    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires.toUTCString()}; path=/; Secure; SameSite=Strict`;
  },

  get: (name: string): string | null => {
    const cookies = document.cookie.split(";");
    for (const cookie of cookies) {
      const [key, value] = cookie.trim().split("=");
      if (key === name) {
        return decodeURIComponent(value);
      }
    }
    return null;
  },

  remove: (name: string) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  },

  getToken: (): string | null => {
    return cookieUtils.get("accessToken");
  },

  setToken: (token: string) => {
    cookieUtils.set("accessToken", token, 7);
  },

  removeToken: () => {
    cookieUtils.remove("accessToken");
  },

  auth: () => {
    const token = cookieUtils.getToken();

    if (!token) {
      throw new Error("احراز هویت نشده است. لطفاً وارد شوید.");
    }

    return token;
  },
};
