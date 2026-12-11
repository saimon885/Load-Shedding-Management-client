export interface ProfileData {
  id?: string;
  name?: string | null;
  email?: string | null;
  googleId?: string | null;
  authProvider?: string | null;
  emailVerified?: boolean | null;
  role?: string | null;
  areaId?: string | null;
  status?: string | null;
  createdAt?: string | null;
  profile?: {
    id?: string | null;
    profileImage?: string | null;
    imagePublishedID?: string | null;
    address?: string;
    phone?: string | null;
    userId?: string | null;
  } | null;
}

export interface ProfileProps {
  data?: ProfileData | null;
}
