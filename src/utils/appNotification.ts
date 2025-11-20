import type { IMaybe, NotificationArgs, NotificationIconType } from "~/types";

type NotifyFn = (type: NotificationIconType, options: NotificationArgs) => void;

let globalNotify: IMaybe<NotifyFn> = null;

/**
 * @function setGlobalNotify
 * @description Set the global notify function. This should be called once (in your provider).
 */
export const setGlobalNotify = (notifyFn: NotifyFn): void => {
  globalNotify = notifyFn;
};

/**
 * @function notify
 * @description Call the global notify function if it is set.
 */
export const notify = (
  type: NotificationIconType,
  options: NotificationArgs
): void => {
  if (globalNotify) {
    globalNotify(type, options);
  } else {
    console.error("Global notify function is not set.");
  }
};
