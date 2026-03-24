'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Package, LogOut } from 'lucide-react';

export function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('idToken');
    router.push('/login');
  };

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Package className="w-6 h-6" />
          <span className="font-semibold text-xl">Items Manager</span>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </nav>
  );
}
