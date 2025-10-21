export interface IRoute {
  title: string;
  href: string;
  endpoint: string;
}

export interface IPaths {
  [key: string]: IRoute;
}