import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'OKKO Control', robots: { index: false, follow: false } };

export default function ControlRootLayout({ children }: { children: React.ReactNode }) {
  return <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>{children}<Toaster /></ThemeProvider>;
}
