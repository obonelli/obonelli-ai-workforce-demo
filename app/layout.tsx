import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {title:'AI Workforce | Mission Control',description:'Interactive enterprise automation simulation'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
