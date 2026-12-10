import {afterEach,beforeEach,describe,expect,it,vi} from 'vitest';
import {cleanup,render,screen,within} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {MemoryRouter} from 'react-router-dom';
import App from '../App';
import {useFavorites} from '../store/favorites';
const success=()=>({ok:true,json:async()=>({bitcoin:{usd:100}})});
beforeEach(()=>{useFavorites.setState({favorites:[]});localStorage.clear();});
afterEach(()=>{cleanup();vi.unstubAllGlobals();});
async function search(){const user=userEvent.setup();render(<MemoryRouter><App/></MemoryRouter>);await user.type(screen.getByRole('textbox',{name:'Buscar criptomoneda'}),'bi');await user.click(screen.getByRole('button',{name:'Consultar precios'}));return user;}
describe('Pulso Abierto',()=>{
  it('marca en listado y desmarca en detalle',async()=>{
    vi.stubGlobal('fetch',vi.fn().mockImplementation(async()=>success()));
    const user=await search();const card=await screen.findByRole('article');
    await user.click(within(card).getByRole('button',{name:'Marcar favorito'}));
    expect(within(card).getByRole('button',{name:'Quitar de favoritos'}).getAttribute('aria-pressed')).toBe('true');
    await user.click(within(card).getByRole('link',{name:'Ver detalle de Bitcoin'}));
    await user.click(await screen.findByRole('button',{name:'Quitar de favoritos'}));
    expect(screen.getByRole('button',{name:'Marcar favorito'}).getAttribute('aria-pressed')).toBe('false');
  });
  it('muestra ausencia de datos',async()=>{
    vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:true,json:async()=>({})}));await search();
    expect(await screen.findByText(/Sin resultados: no se encontraron/)).toBeTruthy();
  });
  it('muestra error y recupera mediante reintento',async()=>{
    vi.stubGlobal('fetch',vi.fn().mockRejectedValueOnce(new Error('Sin conexión')).mockImplementation(async()=>success()));
    const user=await search();expect(await screen.findByText(/Error: no fue posible/)).toBeTruthy();
    await user.click(screen.getByRole('button',{name:'Volver a intentar'}));expect(await screen.findByRole('heading',{name:'Bitcoin'})).toBeTruthy();
  });
  it('recupera favoritos desde almacenamiento y conserva eliminación',async()=>{
    useFavorites.getState().toggle('bitcoin');const saved=localStorage.getItem('pulso-abierto-favorites');expect(saved).toBeTruthy();
    useFavorites.setState({favorites:[]});localStorage.setItem('pulso-abierto-favorites',saved!);await useFavorites.persist.rehydrate();
    expect(useFavorites.getState().favorites).toEqual(['bitcoin']);useFavorites.getState().toggle('bitcoin');await useFavorites.persist.rehydrate();expect(useFavorites.getState().favorites).toEqual([]);
  });
});
