import {renderToString} from 'react-dom/server';
import App,{pages,title} from './App';
import business from '../content/business.json';
export {pages,title,business};
export function render(path:string){return renderToString(<App path={path}/>);}
