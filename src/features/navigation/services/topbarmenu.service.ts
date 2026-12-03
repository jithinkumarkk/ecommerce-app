import { fetchCurrencies } from "@/infrastructure/categoryActions";  
export async function getTopBarMenus() {
  const currencies = await fetchCurrencies();
  return currencies.map((currency) => ({
    currency_id: currency.currency_id,
    currency_name: currency.currency_name,
  })); 
}