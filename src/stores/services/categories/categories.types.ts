/**
=========================================================
* @description get whole of categories
* @tags See categories
* @name getCategories
* @request GET:/categories
* @secure
=========================================================
*/

export type IPayloadRespCategories = void;
export type IRespCategories = string[];

/**
=========================================================
* @description get whole of categories stats
* @tags See categories stats
* @name getCategoriesStats
* @request GET:/categories/stats
* @secure
=========================================================
*/

export type IPayloadRespCategoriesStats = void;
export type IRespCategoriesStats = string[];