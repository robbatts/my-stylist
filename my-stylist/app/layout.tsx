import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'My Stylist', description: 'Your personal wardrobe and outfit stylist' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
