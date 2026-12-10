import {Link} from 'react-router-dom';
import type {Quote} from '../types';
import {FavoriteButton} from './FavoriteButton';
export function CoinCard({coin}:{coin:Quote}){return <article className="card"><h3>{coin.name}</h3><p className="price">{new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(coin.usd)}</p><Link to={`/criptomonedas/${coin.id}`}>Ver detalle de {coin.name}</Link><br/><FavoriteButton id={coin.id}/></article>;}
