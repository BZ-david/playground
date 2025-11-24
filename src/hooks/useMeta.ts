import { useAppStore } from "~/store";

export const useMeta = () => {
  const meta = useAppStore((s) => s.meta);
  const setMeta = useAppStore((s) => s.setMeta);

  return { ...meta, setMeta };
};