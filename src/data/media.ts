import records from './media-manifest.json';
export const media=records;
export const findMedia=(id:string)=>media.find(m=>m.id===id);
export const showMedia=(id:string)=>findMedia(id);
