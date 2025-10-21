export const toEnum = <T extends string>(v: string | null, fallback: T): T =>
  (v as T) || fallback;

export const currency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    n || 0
  );

export const fmtDate = (iso?: string) =>
  iso
    ? new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(iso))
    : "-";
