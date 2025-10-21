// contacts.enum.ts
export enum EContactStatus {
  Potential = "potential",
  Customer = "customer",
  Lapsed = "lapsed",
}
export enum EContactSource {
  CRM = "CRM",
  Organic = "Organic",
}
export enum EContactCategory {
  Education = "education",
  Art = "art",
  Legal = "legal",
  Unknown = "unknown",
  Financial = "financial",
}
export enum EContactSortBy {
  TotalOrderAmount = "total_order_amount",
  CreatedAt = "created_at",
}
export enum EContactSortOrder {
  Asc = "asc",
  Desc = "desc",
}