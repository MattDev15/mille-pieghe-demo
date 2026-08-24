import { Resource } from "@/types/resource";

// Solo "Mara" è un nome verificato (titolare, dalla pagina Facebook
// ufficiale del salone). Il resto dello staff non è stato identificato
// nominalmente nella ricerca: usiamo una risorsa generica "Staff del
// salone" finché non si hanno nomi reali da correggere qui.
export const staff: Resource[] = [
  { id: "mara", name: "Mara", role: "Titolare", enabled: true },
  { id: "staff", name: "Staff del salone", enabled: true },
];
