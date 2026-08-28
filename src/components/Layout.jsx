import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = () => {
    const [sidebarColapsado, setSidebarColapsado] = useState(false);
    const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);

    const toggleSidebar = () => {
        if (window.innerWidth <= 768) {
            setSidebarMobileOpen(!sidebarMobileOpen);
        } else {
            setSidebarColapsado(!sidebarColapsado);
        }
    };

    const cerrarMobile = () => setSidebarMobileOpen(false);

    return (
        <div className="flex h-screen w-screen overflow-hidden bg-[var(--color-fondo-app)] font-sans">
            
            <Sidebar 
                colapsado={sidebarColapsado} 
                mobileOpen={sidebarMobileOpen} 
                onNavigate={cerrarMobile} 
            />

            {sidebarMobileOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-[90] md:hidden transition-opacity backdrop-blur-sm"
                    onClick={toggleSidebar}
                ></div>
            )}

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative transition-all duration-300">
                
                <Header toggleSidebar={toggleSidebar} isMobileOpen={sidebarMobileOpen} />

                <main className="flex-1 overflow-y-auto p-4 md:p-8 relative custom-scrollbar bg-[var(--color-fondo-app)]">
                    <div className="mx-auto w-full h-full">
                        <Outlet />
                    </div>
                </main>
                
            </div>
        </div>
    );
};

export default Layout;