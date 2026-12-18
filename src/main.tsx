import React from "react";
import ReactDOM from "react-dom/client";
import CompanySite from "./CompanySite";
import { CompanyAccess } from "./components/CompanyAccess";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <CompanyAccess>
      <CompanySite />
    </CompanyAccess>
  </React.StrictMode>,
);
