import * as React from 'react';
import { Sidebar, NavItem } from './components/layout/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Imports } from './pages/Imports';
import { Leads } from './pages/Leads';
import { Customer360 } from './pages/Customer360';
import { Campaigns } from './pages/Campaigns';
import { Analytics } from './pages/Analytics';
import { Button } from './components/ui/button';
import { Moon, Sun, Bell, Search, User, Plus } from 'lucide-react';
import { Input } from './components/ui/input';
import { Toaster } from 'sonner';

export default function App() {
  const [activeItem, setActiveItem] = React.useState<NavItem>('dashboard');
  const [isDark, setIsDark] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const renderContent = () => {
    switch (activeItem) {
      case 'dashboard': return <Dashboard />;
      case 'imports': return <Imports />;
      case 'leads': return <Leads onSelectLead={(id) => { setActiveItem('customer360'); window.scrollTo(0, 0); }} />;
      case 'customer360': return <Customer360 />;
      case 'campaigns': return <Campaigns />;
      case 'analytics': return <Analytics />;
      default: return <div className="p-8">Módulo em desenvolvimento...</div>;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      <Sidebar 
        activeItem={activeItem} 
        onChangeItem={setActiveItem} 
        mobileOpen={mobileMenuOpen}
        setMobileOpen={setMobileMenuOpen}
      />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-14 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950 z-10 gap-4">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <Button 
              variant="outline" 
              size="icon" 
              className="lg:hidden h-8 w-8 shrink-0 border-slate-800 bg-slate-900 text-slate-400 hover:text-white" 
              onClick={() => setMobileMenuOpen(true)}
            >
              <Search className="md:hidden" size={14} />
              <div className="hidden md:block text-[10px]">Menu</div>
            </Button>
            
            <h2 className="hidden sm:block text-[11px] font-medium text-slate-400 uppercase tracking-widest">
              Home / {activeItem === 'dashboard' ? 'Dashboard' : activeItem.toUpperCase()}
            </h2>

            <div className="hidden md:flex items-center flex-1 max-w-md ml-4">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                <Input 
                  placeholder="Buscar leads, pedidos, campanhas..." 
                  className="pl-9 h-8 bg-slate-900 border-slate-800 rounded-md text-xs py-1.5 focus-visible:ring-indigo-500/50 focus-visible:border-indigo-500/50" 
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-900">
               <Plus className="w-4 h-4 p-0.5 bg-indigo-600 text-white rounded-md" />
            </Button>
            <div className="h-6 w-[1px] bg-slate-800 mx-1"></div>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-900 overflow-hidden relative">
              <Bell size={16} />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white hover:bg-slate-900" onClick={() => setIsDark(!isDark)}>
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-950">
          {renderContent()}
        </div>

        {/* Status Bar Footer */}
        <footer className="h-8 bg-slate-900 border-t border-slate-800 px-6 flex items-center justify-between text-[10px] text-slate-500 shrink-0">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-500">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
              Sistemas Online
            </span>
            <span className="hidden sm:inline opacity-50">|</span>
            <span className="hidden sm:inline">Bot: v2.0.4-stable</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Dialog Orchestra © 2024</span>
          </div>
        </footer>
      </main>
      <Toaster theme="dark" position="top-right" />
    </div>
  );
}

