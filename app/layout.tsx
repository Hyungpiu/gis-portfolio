import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Tanyaporn Wiangnon | GIS & Geospatial Technology',description:'Portfolio of Tanyaporn Wiangnon — mapping operations, spatial data analysis and Web GIS development in Thailand.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
