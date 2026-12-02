import { useEffect, useState } from "react";
const KEY = "rw-demo-session";
export function useDemoSession() {
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => { setSignedIn(sessionStorage.getItem(KEY) === "1"); }, []);
  return {
    signedIn,
    signIn: () => { sessionStorage.setItem(KEY, "1"); setSignedIn(true); },
    signOut: () => { sessionStorage.removeItem(KEY); setSignedIn(false); },
  };
}
