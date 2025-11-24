import { memo, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGE_MAP } from "~/i18n/languageMap";
import { useAppStore } from "~/store";
import { ModalBase } from "./ModalBase";

function TranslateModalComponent() {
  const { t, i18n } = useTranslation();
  const translate = useAppStore((s) => s.translate);
  const closeModal = useAppStore((s) => s.closeModal);
  const setTranslateSelect = useAppStore((s) => s.setTranslateSelect);
  const setTranslations = useAppStore((s) => s.setTranslations);
  const product = useAppStore((s) => s.product);
  const organization = useAppStore((s) => s.organization);

  const translations = useMemo(
    () => translate.translations || {},
    [translate.translations]
  );
  const targetProductId = product?.pk || "";
  const targetOrgId = organization?.pk || "";

  const selectLanguage = useCallback(
    (short: string) => {
      const state = useAppStore.getState();
      const prev = state.translateSelect;
      const exists = prev.find(
        (l) =>
          (targetProductId && l.idProduct === targetProductId) ||
          (targetOrgId && l.idOrganization === targetOrgId)
      );
      if (exists && exists.short_name === short) {
        closeModal("translate");
        return;
      }
      const mapEntry = LANGUAGE_MAP[short];
      const longName = mapEntry ? t(mapEntry.labelKey) : short;
      const filtered = prev.filter(
        (l) =>
          !(
            (targetProductId && l.idProduct === targetProductId) ||
            (targetOrgId && l.idOrganization === targetOrgId)
          )
      );
      const next = [
        ...filtered,
        {
          short_name: short,
          long_name: longName,
          idProduct: targetProductId,
          idOrganization: targetOrgId,
        },
      ];
      // Avoid update if shallow-equal
      const sameLength = next.length === prev.length;
      const shallowEqual =
        sameLength && next.every((item, i) => item === prev[i]);
      if (!shallowEqual) setTranslateSelect(next);
      if (i18n.language !== short) {
        i18n.changeLanguage(short).catch(() => {});
      }
      if (translations && Object.keys(translations).length > 0) {
        setTranslations(translations as Record<string, string>);
      }
      closeModal("translate");
    },
    [
      closeModal,
      setTranslateSelect,
      setTranslations,
      translations,
      targetProductId,
      targetOrgId,
      i18n,
      t,
    ]
  );

  return (
    <ModalBase
      isOpen={translate.isOpen}
      onClose={() => closeModal("translate")}
      hideClose={translate.isHiddenClose}
      size="sm"
    >
      <h2 className="text-xl font-semibold mb-4">{t("translate.title")}</h2>
      <div className="space-y-2">
        {Object.keys(translations).map((key) => {
          const mapEntry = LANGUAGE_MAP[key];
          return (
            <button
              key={key}
              onClick={() => selectLanguage(key)}
              className="w-full text-left px-4 py-3 rounded border border-gray-200 hover:border-brand-blue hover:bg-brand-blue/5"
            >
              <span className="font-medium uppercase">
                {mapEntry ? t(mapEntry.labelKey) : key}
              </span>
            </button>
          );
        })}
        {Object.keys(translations).length === 0 && (
          <p className="text-sm text-gray-500">No translations available.</p>
        )}
      </div>
    </ModalBase>
  );
}

export const TranslateModal = memo(TranslateModalComponent);
