import { isRejectedWithValue, isFulfilled } from "@reduxjs/toolkit";
import { message } from "antd";

export const rtkQueryErrorToaster = () => (next: any) => (action: any) => {
  // Check if the action is a fulfilled mutation
  if (isFulfilled(action)) {
    const { method } = action.meta.arg || {};
    if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
      if (action.payload?.message) {
        message.success(action.payload.message);
      }
    }
  }

  // Check if the action is a rejected request
  if (isRejectedWithValue(action)) {
    const errorMsg =
      action.payload?.data?.message || "An unexpected error occurred.";
    message.error(errorMsg);
  }

  return next(action);
};