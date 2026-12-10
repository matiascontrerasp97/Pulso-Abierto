export const coins = [{id:'bitcoin',name:'Bitcoin'},{id:'ethereum',name:'Ethereum'},{id:'solana',name:'Solana'}] as const;
export type CoinId = typeof coins[number]['id'];
export type PriceResponse = Record<CoinId,{usd:number}>;
export type Quote = {id:CoinId;name:string;usd:number};
export type RequestStatus='initial'|'loading'|'result'|'empty'|'error';
