import {afterEach,describe,expect,it,vi} from 'vitest';
import {fetchPrices} from '../services/prices';
afterEach(()=>vi.unstubAllGlobals());
describe('Servicio CoinGecko',()=>{
  it('transforma una respuesta HTTP exitosa',async()=>{
    vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:true,json:async()=>({bitcoin:{usd:100},ethereum:{usd:20}})}));
    expect(await fetchPrices()).toEqual([{id:'bitcoin',name:'Bitcoin',usd:100},{id:'ethereum',name:'Ethereum',usd:20}]);
  });
  it('rechaza una respuesta HTTP no exitosa',async()=>{
    vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:false,status:503}));
    await expect(fetchPrices()).rejects.toThrow('Error HTTP 503');
  });
});
