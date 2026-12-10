import type {Quote} from '../types';
import {CoinCard} from './CoinCard';
export function CoinList({items}:{items:Quote[]}){return <div className="cards">{items.map(item=><CoinCard key={item.id} coin={item}/>)}</div>;}
