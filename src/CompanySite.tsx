import { useEffect } from "react";
import App from "./redesign/App";
import "./redesign/index.css";

export default function CompanySite() {
  useEffect(() => {
    document.documentElement.classList.add("js-reveal");
    return () => document.documentElement.classList.remove("js-reveal");
  }, []);

  return <App />;
}
