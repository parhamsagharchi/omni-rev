import type { TAction, TState } from "./contacts.types";

export function reducer(state: TState, action: TAction): TState {
  switch (action.type) {
    case "SET_PAGE":
      return { ...state, page: action.payload };
    case "SET_PER_PAGE":
      return { ...state, perPage: action.payload, page: 1 };
    case "SET_QUERY":
      return { ...state, q: action.payload, page: 1 };
    case "SET_STATUS":
      return { ...state, status: action.payload, page: 1 };
    case "SET_MARKET":
      return { ...state, market: action.payload, page: 1 };
    case "SET_SORT":
      return {
        ...state,
        sortBy: action.payload.field,
        sortOrder: action.payload.order,
        page: 1,
      };
    case "RESET_PAGE":
      return { ...state, page: 1 };
    default:
      return state;
  }
}
