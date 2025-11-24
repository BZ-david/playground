import React from "react";
import Modal from "~/components/modal";
import { Text } from "~/components/text";
import Button from "~/components/button";
import { cn } from "~/lib/cn";

export interface TranslateUser {
  id: string;
  avatar?: string;
  name: string;
  status?: "completed" | "incomplete" | string;
  actionLabel?: string;
  onAction?: () => void;
}

export interface TranslateModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: TranslateUser[];
}

const statusColorMap: Record<string, string> = {
  completed: "text-[#009B97]",
  incomplete: "text-brand-danger",
};

export const TranslateModal: React.FC<TranslateModalProps> = ({
  isOpen,
  onClose,
  users,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="medium"
      heading={
        <Text preset="label" weight="bold">
          Translators
        </Text>
      }
      paddingClass="px-6"
    >
      <div className="space-y-4">
        {users.map((u, i) => (
          <div
            key={u.id}
            className={cn(
              "flex items-center justify-between pb-4 border-b border-brand-text/30",
              i === users.length - 1 && "pb-0 border-none"
            )}
          >
            <div className="grid grid-cols-[2.25rem_auto] gap-x-4 items-center">
              {u.avatar && (
                <img
                  src={u.avatar}
                  alt={u.name}
                  className="w-9 h-9 rounded-full object-cover"
                  loading="lazy"
                />
              )}
              <div className="flex flex-col justify-center h-9">
                <Text weight="bold" className="text-black text-sm leading-5">
                  {u.name}
                </Text>
                <Text
                  preset="caption"
                  className={cn(
                    "capitalize text-[12px] leading-3",
                    u.status ? statusColorMap[u.status] : "text-brand-text/40"
                  )}
                >
                  {u.status ?? "pending"}
                </Text>
              </div>
            </div>
            <div className="flex flex-col items-end justify-between h-9">
              {u.actionLabel && (
                <Button
                  variant="outline"
                  onClick={u.onAction}
                  className="h-9 px-4 text-[12px]"
                >
                  {u.actionLabel}
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default TranslateModal;
