import type { ReactNode } from "react";
import { create } from "zustand";
import { createJSONStorage, devtools, persist } from "zustand/middleware";
import type { LanguageMapProp } from "~/components/product-tabs/templates/ProductLanguage";
import type {
  BlocknitiveStatsData,
  Lot,
  Organization,
  Product,
  ProductMilestone,
  ProductProofPoint,
} from "~/types";
import { StoreEnum } from "~/utils";

export type TranslationSelect = {
  short_name: string;
  long_name: string;
  idProduct: string;
  idOrganization: string;
};

// Modal States
interface ModalState<T = unknown> {
  isOpen: boolean;
  data?: T;
}

interface ModalsState {
  proofPoint: ModalState<ProductProofPoint>;
  proofPointDetail: ModalState<ProductProofPoint> & {
    wineProductLanguage?: LanguageMapProp;
  };
  mediaEvidence: ModalState<{ name: string; url: string }>;
  evidence: ModalState<ProductProofPoint["evidences"][number]>;
  cycleLife: ModalState<ProductMilestone>;
  review: ModalState;
  blockchainDetail: ModalState<{
    proof?: ProductProofPoint;
    lotId?: string;
    lotData?: Lot;
    isStatic?: boolean;
  }>;
  translate: ModalState & {
    isHiddenClose?: boolean;
    translations?: Record<string, string> | null;
  };
}

// Other States
interface OtherStates {
  layout: {
    loading: boolean;
    errorType: string | null;
    errorUrl?: string;
    orgLogoUrl?: string;
    hideOrgData?: boolean;
    skeletonLoader?: ReactNode;
    headerTitle?: string;
    headerAvatarUrl?: string;
    headerBackLink?: {
      to: string;
      text: string;
    };
    pageType?:
      | "product"
      | "lot"
      | "organization"
      | "wine"
      | "winery"
      | "certificate"
      | "check"
      | "error404";
  };
  organization: Organization | null;
  organizationName: string;
  organizationLogo: string;
  product: Product | null;
  lotId: string;
  lotInternalId: string;
  answeredReviews: string[];
  tab: "info" | "milestones" | "reviews" | "share";
  link: { secureShortURL: string; shortURL: string } | null;
  blockStats: BlocknitiveStatsData | null;
  translateSelect: TranslationSelect[];
  mobileNav: {
    isMenuOpen: boolean;
    activeTab: "info" | "milestones" | "reviews" | "share";
  };
}

type AppState = ModalsState & OtherStates;

// Actions
interface ModalActions {
  openModal: <K extends keyof ModalsState>(
    modal: K,
    data?: ModalsState[K]["data"]
  ) => void;
  closeModal: (modal: keyof ModalsState) => void;
  // Specialized convenience actions for parity with legacy Redux naming
  openTranslateSelectModal: () => void;
  openBlockchainDetailLot: (payload: {
    lotId: string;
    lotData: Lot;
    isStatic?: boolean;
  }) => void;
}

interface OtherActions {
  setLayoutState: (layoutState: Partial<OtherStates["layout"]>) => void;
  setOrganization: (organization: Organization) => void;
  setOrganizationInfo: (info: { name: string; logo: string }) => void;
  setProduct: (product: Product) => void;
  setLotId: (lotId: string) => void;
  setInternalId: (internalId: string) => void;
  setHaveAnswered: (reviewId: string) => void;
  setMobileNav: (tab: "info" | "milestones" | "reviews" | "share") => void;
  toggleMobileMenu: () => void;
  setLink: (link: { secureShortURL: string; shortURL: string } | null) => void;
  setBlockState: (blockStats: BlocknitiveStatsData | null) => void;
  setTranslateSelect: (select: TranslationSelect[]) => void;
  setWineProductLanguage: (language: LanguageMapProp) => void;
  setTranslations: (translations: Record<string, string> | null) => void;
  reset: () => void;
}

type AppActions = ModalActions & OtherActions;

const initialState: AppState = {
  // Modals
  proofPoint: { isOpen: false },
  proofPointDetail: { isOpen: false },
  mediaEvidence: { isOpen: false },
  evidence: { isOpen: false },
  cycleLife: { isOpen: false },
  review: { isOpen: false },
  blockchainDetail: { isOpen: false },
  translate: { isOpen: false, isHiddenClose: true, translations: null },
  // Other states
  layout: {
    loading: false,
    errorType: null,
    skeletonLoader: undefined,
  },
  organization: null,
  organizationName: "",
  organizationLogo: "",
  product: null,
  lotId: "",
  lotInternalId: "",
  answeredReviews: [],
  tab: "info",
  link: null,
  blockStats: null,
  translateSelect: [],
  mobileNav: {
    isMenuOpen: false,
    activeTab: "info",
  },
};

export const useAppStore = create<AppState & AppActions>()(
  devtools(
    persist(
      (set) => ({
        ...initialState,
        // Modal actions
        openModal: (modal, data) =>
          set((state) => {
            const current = state[modal];
            if (current.isOpen && current.data === data) return {};
            if (modal === "translate" && typeof data === "object" && data) {
              const payload = data as Partial<ModalsState["translate"]>;
              const nextTranslate: ModalsState["translate"] = {
                ...state.translate,
                isOpen: true,
                data,
                translations:
                  payload.translations !== undefined
                    ? (payload.translations as Record<string, string> | null)
                    : state.translate.translations,
                isHiddenClose:
                  payload.isHiddenClose !== undefined
                    ? payload.isHiddenClose
                    : state.translate.isHiddenClose,
              };
              return { translate: nextTranslate };
            }
            return { [modal]: { ...current, isOpen: true, data } } as any;
          }),
        closeModal: (modal) =>
          set((state) => ({
            [modal]: { ...state[modal], isOpen: false, data: undefined },
          })),
        openTranslateSelectModal: () =>
          set((state) => ({
            translate: {
              ...state.translate,
              isOpen: true,
              translations: null,
              isHiddenClose: false,
            },
          })),
        openBlockchainDetailLot: (payload) =>
          set((state) => ({
            blockchainDetail: {
              ...state.blockchainDetail,
              isOpen: true,
              lotId: payload.lotId,
              lotData: payload.lotData,
              isStatic: payload.isStatic ?? false,
            },
          })),
        // Other actions
        setLayoutState: (layoutState) =>
          set((state) => {
            const current = state.layout;
            const next = { ...current, ...layoutState };
            let changed = false;
            for (const key in next) {
              const prevVal = current[key as keyof typeof current];
              const nextVal = next[key as keyof typeof next];
              if (prevVal === nextVal) continue;
              // Deep compare simple objects (headerBackLink, etc.) to avoid treating identical objects as changes
              if (
                prevVal &&
                nextVal &&
                typeof prevVal === "object" &&
                typeof nextVal === "object"
              ) {
                try {
                  if (JSON.stringify(prevVal) === JSON.stringify(nextVal)) {
                    continue; // treat as unchanged
                  }
                } catch {
                  // ignore stringify errors; treat as changed
                }
              }
              changed = true;
              break;
            }
            if (!changed) return {};
            return { layout: next };
          }),
        setOrganization: (organization) => set({ organization }),
        setOrganizationInfo: (info) =>
          set({ organizationName: info.name, organizationLogo: info.logo }),
        setProduct: (product) => set({ product }),
        setLotId: (lotId) => set({ lotId }),
        setInternalId: (internalId) => set({ lotInternalId: internalId }),
        setHaveAnswered: (reviewId) =>
          set((state) => ({
            answeredReviews: [...state.answeredReviews, reviewId],
          })),
        setMobileNav: (tab) =>
          set((state) => ({
            ...state,
            mobileNav: { ...state.mobileNav, activeTab: tab },
          })),
        toggleMobileMenu: () =>
          set((state) => ({
            mobileNav: {
              ...state.mobileNav,
              isMenuOpen: !state.mobileNav.isMenuOpen,
            },
          })),
        setLink: (link) => set({ link }),
        setBlockState: (blockStats) => set({ blockStats }),
        setTranslateSelect: (translateSelect) =>
          set((state) => {
            const prev = state.translateSelect;
            if (prev === translateSelect) return {};
            if (
              prev.length === translateSelect.length &&
              prev.every((v, i) => v === translateSelect[i])
            ) {
              return {};
            }
            return { translateSelect };
          }),
        setWineProductLanguage: (language) =>
          set((state) => ({
            proofPointDetail: {
              ...state.proofPointDetail,
              wineProductLanguage: language,
            },
          })),
        setTranslations: (translations) =>
          set((state) => {
            const current = state.translate.translations;
            if (current === translations) return {};
            try {
              if (
                current &&
                translations &&
                JSON.stringify(current) === JSON.stringify(translations)
              ) {
                return {};
              }
            } catch {
              /* ignore stringify errors */
            }
            return { translate: { ...state.translate, translations } };
          }),
        reset: () => set(initialState),
      }),
      {
        name: StoreEnum.APP,
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          answeredReviews: state.answeredReviews,
          translateSelect: state.translateSelect,
          organizationName: state.organizationName,
          organizationLogo: state.organizationLogo,
          // Do not persist layout state
        }),
      }
    ),
    { name: StoreEnum.APP }
  )
);
