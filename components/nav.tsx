import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { navItems } from '@/lib/nav-items';

export default function Nav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const isActive = (href: string) => {
    // Handle exact match for root and partial matches for nested routes
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href) && pathname !== '/';
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar - Hidden on mobile by default */}
      <aside className="w-64 border-r border-border bg-muted/50 backdrop-blur-md hidden md:block">
        <div className="flex flex-col h-full p-4 space-y-2">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted/70 transition-colors">
            <span className="text-xl font-semibold">KhataBot</span>
          </div>

          {/* Navigation */}
          <nav className="mt-6 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3 rounded-md px-3 py-2 text-sm font-medium
                  ${isActive(item.href)
                    ? 'bg-primary/10 text-primary'
                    : 'text-foreground/70 hover:bg-muted/70 hover:text-foreground'}`}
              >
                {/* Placeholder for icon - you can replace with actual icon component */}
                <div className="h-5 w-5 flex items-center justify-center">
                  {/* Example: using Lucide icons - you'll need to install lucide-react */}
                  {/* <item.icon className="h-4 w-4" /> */}
                  {/* For now, we'll use a dot */}
                  {isActive(item.href) && (
                    <div className="h-2.5 w-2.5 bg-primary rounded-full" />
                  )}
                </div>
                <span>{item.title}</span>
              </a>
            ))}
          </nav>

          {/* Spacer */}
          <div className="mt-auto" />

          {/* Footer - Settings etc. */}
          <div className="border-t border-border pt-4">
            <a href="/settings" className="flex items-center space-x-3 rounded-md px-3 py-2 text-sm font-medium text-foreground/60 hover:bg-muted/70 hover:text-foreground">
              <div className="h-5 w-5 flex items-center justify-center">
                {/* Settings icon placeholder */}
              </div>
              <span>Settings</span>
            </a>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Overlay and Button */}
      <div className="md:hidden">
        {/* Drawer Overlay */}
        {isMobileDrawerOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={() => setIsMobileDrawerOpen(false)}>
          </div>
        )}

        {/* Mobile Drawer */}
        <div className={`fixed left-0 top-0 h-full w-64 bg-muted/60 backdrop-blur-md z-50 transform transition-transform duration-300
          ${isMobileDrawerOpen ? 'translate-x-0' : '-translate-x-full'} border-r border-border`}>
          <div className="flex flex-col h-full p-4 space-y-2">
            {/* Mobile Header */}
            <div className="flex justify-between items-center pb-2 border-b border-border">
              <span className="text-xl font-semibold">KhataBot</span>
              <button
                onClick={() => setIsMobileDrawerOpen(false)}
                className="text-foreground/60 hover:text-foreground"
              >
                ×
              </button>
            </div>

            {/* Mobile Navigation */}
            <nav className="mt-4 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-3 rounded-md px-3 py-2 text-sm font-medium
                    ${isActive(item.href)
                      ? 'bg-primary/20 text-primary'
                      : 'text-foreground/60 hover:bg-muted/70 hover:text-foreground'}`}
                >
                  <div className="h-5 w-5 flex items-center justify-center">
                    {isActive(item.href) && (
                      <div className="h-2.5 w-2.5 bg-primary rounded-full" />
                    )}
                  </div>
                  <span>{item.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="fixed left-4 top-4 z-50 p-2 rounded-md bg-muted/60 backdrop-blur-md hover:bg-muted/70 transition-colors">
          <button
            onClick={() => setIsMobileDrawerOpen(!isMobileDrawerOpen)}
            className="text-foreground/60 hover:text-foreground"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-border bg-muted/50 backdrop-blur-md">
          <h1 className="text-xl font-semibold text-foreground">
            {/* Get current page title from nav items */}
            {navItems.find(item => pathname.startsWith(item.href) && item.href !== '/')?.title ||
             (pathname === '/' ? 'Dashboard' : 'KhataBot')}
          </h1>

          {/* User avatar/actions placeholder */}
          <div className="flex items-center space-x-3">
            <button className="p-2 rounded-md text-foreground/60 hover:bg-muted/70 hover:text-foreground">
              {/* Bell icon placeholder */}
            </button>
            <div className="h-8 w-8 bg-primary/20 rounded-full flex items-center justify-center">
              {/* User avatar placeholder */}
              AV
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}