import {coins,type PriceResponse,type Quote} from '../types';
const url='https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';
export async function fetchPrices(signal?:AbortSignal):Promise<Quote[]> {
  const response=await fetch(url,{signal});
  if(!response.ok) throw new Error(`Error HTTP ${response.status}`);
  const raw:unknown=await response.json();
  if(!raw || typeof raw!=='object' || Array.isArray(raw)) throw new Error('Respuesta inválida de CoinGecko');
  const json=raw as Partial<PriceResponse>;
  return coins.flatMap(c=>{const usd=json[c.id]?.usd;return typeof usd==='number'&&Number.isFinite(usd)?[{id:c.id,name:c.name,usd}]:[];});
}
