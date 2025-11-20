import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { INotSure } from "~/types";
import { StoreEnum } from "~/utils";
import useUtilStore, { type UtilAppState, type UtilState } from "./util";

type IAppStore = UtilAppState;
type IAppStoreState = UtilState;

const createStore = () => {
  return create<IAppStore>()(
    devtools(
      (set) => {
        // Utility function to handle subscription
        const subscribeToStore = (
          store: INotSure,
          set: (state: IAppStoreState) => void
        ) => {
          store.subscribe((state: IAppStoreState) => {
            set(state);
          });
        };

        // Subscribe to each store using the utility function
        subscribeToStore(useUtilStore, set);

        const utilStore = useUtilStore.getState();

        return {
          ...utilStore,
        };
      },
      { name: StoreEnum.APP }
    )
  );
};

export const useAppStore = createStore();
