export interface SubUser {
  username: string;
  password: string;
  name: string;
}

const SUPER_PASSWORD_KEY = "ajwad_super_password";
const SUB_USERS_KEY = "ajwad_sub_users";
const DEFAULT_SUPER_PASSWORD = "ajwad2024";

export function getSuperPassword(): string {
  return localStorage.getItem(SUPER_PASSWORD_KEY) ?? DEFAULT_SUPER_PASSWORD;
}

export function setSuperPassword(pw: string): void {
  localStorage.setItem(SUPER_PASSWORD_KEY, pw);
}

export function getSubUsers(): SubUser[] {
  try {
    const stored = localStorage.getItem(SUB_USERS_KEY);
    if (stored) return JSON.parse(stored) as SubUser[];
  } catch {
    // ignore
  }
  return [];
}

export function addSubUser(user: SubUser): void {
  const users = getSubUsers();
  users.push(user);
  localStorage.setItem(SUB_USERS_KEY, JSON.stringify(users));
}

export function updateSubUser(
  username: string,
  updates: Partial<SubUser>,
): void {
  const users = getSubUsers().map((u) =>
    u.username === username ? { ...u, ...updates } : u,
  );
  localStorage.setItem(SUB_USERS_KEY, JSON.stringify(users));
}

export function deleteSubUser(username: string): void {
  const users = getSubUsers().filter((u) => u.username !== username);
  localStorage.setItem(SUB_USERS_KEY, JSON.stringify(users));
}

export function validateLogin(
  username: string,
  password: string,
): { role: "super" | "sub"; name: string } | null {
  if (username === "admin") {
    if (password === getSuperPassword()) {
      return { role: "super", name: "Super Admin" };
    }
    return null;
  }
  const users = getSubUsers();
  const user = users.find(
    (u) => u.username === username && u.password === password,
  );
  if (user) {
    return { role: "sub", name: user.name };
  }
  return null;
}
