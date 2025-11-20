import { useLocation } from "@tanstack/react-router";
import metaConfig from "~/config/meta.json";

export function useMeta() {
  const location = useLocation();
  const path = location.pathname.replace(/^\//, "").split("/")[0] || "home"; 
  
  if (Object.prototype.hasOwnProperty.call(metaConfig, path)) {
    return metaConfig[path as keyof typeof metaConfig];
  }
  return metaConfig.default;
}
