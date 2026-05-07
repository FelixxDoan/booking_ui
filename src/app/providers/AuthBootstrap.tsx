import { useEffect } from "react";
import type { PropsWithChildren } from "react";
import { useAuthStore } from "../store/auth.store";

const AuthBootstrap = ({ children }: PropsWithChildren) => {
  const bootstrapAuth = useAuthStore((state) => state.bootstrapAuth);
  const isLoading = useAuthStore((state) => state.isLoading);

  useEffect(() => {
    bootstrapAuth();
  }, []);


  if (isLoading) return <div>Loading ...</div>;

  return <>{children}</>;
};

export default AuthBootstrap;
