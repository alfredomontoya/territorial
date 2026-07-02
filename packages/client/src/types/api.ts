export interface LoginResponse {
  token: string;
  user: {
    id: string;
    nombres: string;
    email: string;
    roles: { id: string; name: string }[];
    permissions: string[];
  };
}
