import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'Aria AI Travel Planner', description: 'Hybrid conversational AI travel companion for planning, flights, hotels, activities, and checkout.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
