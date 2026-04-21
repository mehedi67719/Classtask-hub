import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { loginuser } from "./Api/user";

export const useAuth = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

//   console.log(user)

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.email) {
        setLoading(false);
        return;
      }

      const data = await loginuser(user.email);
      setProfile(data);
      setLoading(false);
    };

    fetchProfile();
  }, [user]);


  console.log(profile)
  console.log(user)
  return { user, profile, loading };
};