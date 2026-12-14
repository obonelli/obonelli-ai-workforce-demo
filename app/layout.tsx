import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {title:'AI Workforce | Enterprise Automation',description:'Interactive enterprise automation simulation'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="es"><body>{children}</body></html>}
