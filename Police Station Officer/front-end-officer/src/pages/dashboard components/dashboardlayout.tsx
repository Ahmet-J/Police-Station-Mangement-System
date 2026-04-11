import { useState, useEffect, useRef } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FolderKanban,
  FileText,
  AlertCircle,
  LogOut,
  Menu,
  X,
  ChevronRight,
  UserCircle,
  Settings,
  Building2,
  Home,
  Shield,
  BarChart3,
  Bell,
  Search,
  User,
  Mail,
  Key,
  Moon,
  Sun,
  HelpCircle,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DarkModeToggle } from "@/components/ui/dark-mode-toggle";
import { AppDispatch } from "@/Redux/store";
import { resetloginstate } from "@/Redux/slice/pages/login";
import { useDispatch } from "react-redux";
import { logout } from "@/Redux/slice/pages/userinfo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuShortcut,
} from "@/components/ui/dropdown-menu";

// Navigation items with colors
const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
    textColor: "text-blue-600 dark:text-blue-400",
  },
  {
    name: "Case",
    href: "/dashboard/case",
    icon: Briefcase,
    color: "from-blue-600 to-indigo-600",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
    textColor: "text-blue-600 dark:text-blue-400",
  },
  {
    name: "Crime",
    href: "/dashboard/crime",
    icon: AlertCircle,
    color: "from-red-500 to-pink-500",
    bgColor: "bg-red-100 dark:bg-red-900/30",
    textColor: "text-red-600 dark:text-red-400",
  },
  {
    name: "Report",
    href: "/dashboard/report",
    icon: FileText,
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
    textColor: "text-amber-600 dark:text-amber-400",
  },
  {
    name: "Detention",
    href: "/dashboard/detention",
    icon: UserCircle,
    color: "from-cyan-500 to-blue-500",
    bgColor: "bg-cyan-100 dark:bg-cyan-900/30",
    textColor: "text-cyan-600 dark:text-cyan-400",
  },
  {
    name: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    color: "from-purple-600 to-pink-600",
    bgColor: "bg-purple-100 dark:bg-purple-900/30",
    textColor: "text-purple-600 dark:text-purple-400",
  },
];

// Quick stats for dashboard header


const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const handleSettings = () => {
    navigate("/dashboard/settings");
    setDropdownOpen(false);
  };

  const handleProfile = () => {
    navigate("/dashboard/profile");
    setDropdownOpen(false);
  };

  const toggleSidebar = () => {
    if (isMobile) {
      setShowMobileSidebar(!showMobileSidebar);
    } else {
      setSidebarOpen(!sidebarOpen);
    }
  };

  const closeMobileSidebar = () => {
    setShowMobileSidebar(false);
  };

  // Get current page info
  const currentPage = navigation.find(item => item.href === location.pathname) || navigation[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-all duration-300">
      {/* Mobile Sidebar Overlay */}
      {isMobile && showMobileSidebar && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity"
          onClick={closeMobileSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-screen transition-all duration-300 ease-in-out",
          "bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl",
          "border-r border-gray-200/50 dark:border-gray-700/50 shadow-2xl",
          isMobile ? (
            showMobileSidebar ? "translate-x-0" : "-translate-x-full"
          ) : (
            sidebarOpen ? "w-72" : "w-24"
          )
        )}
      >
        {/* Gradient Decoration */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

        {/* Logo */}
        <div className={cn(
          "flex h-20 items-center border-b border-gray-200/50 dark:border-gray-700/50",
          sidebarOpen ? "justify-between px-6" : "justify-center px-2"
        )}>
          {sidebarOpen ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Officer Dashboard
              </span>
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
          )}
          
          {/* Close button for mobile */}
          {isMobile && sidebarOpen && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="lg:hidden dark:text-gray-300 dark:hover:text-white"
            >
              <X size={20} />
            </Button>
          )}
        </div>

        {/* User Profile Summary - Only when sidebar open */}
        {sidebarOpen && (
          <div className="px-4 py-4 border-b border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800/50">
              <Avatar className="w-12 h-12 border-2 border-white dark:border-gray-700 shadow-lg">
                <AvatarFallback className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
                  SA
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                  Sacad Ahmed
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  Officer
                </p>
              </div>
              <Badge className="bg-green-500 text-white border-0 text-xs">Online</Badge>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-16rem)]">
          <TooltipProvider delayDuration={0}>
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Tooltip key={item.name}>
                  <TooltipTrigger asChild>
                    <Link
                      to={item.href}
                      onClick={closeMobileSidebar}
                      className={cn(
                        "flex items-center rounded-xl transition-all duration-200 group relative overflow-hidden",
                        sidebarOpen ? "px-4 py-3" : "px-3 py-3 justify-center",
                        isActive 
                          ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50"
                      )}
                    >
                      <div className={cn(
                        "flex items-center justify-center",
                        isActive ? "text-white" : item.textColor
                      )}>
                        <item.icon size={20} />
                      </div>
                      
                      {sidebarOpen && (
                        <span className="ml-3 text-sm font-medium">{item.name}</span>
                      )}

                      {isActive && sidebarOpen && (
                        <ChevronRight className="absolute right-2 w-4 h-4 text-white/70" />
                      )}
                    </Link>
                  </TooltipTrigger>
                  {!sidebarOpen && (
                    <TooltipContent side="right" className="bg-gray-900 text-white border-0">
                      {item.name}
                    </TooltipContent>
                  )}
                </Tooltip>
              );
            })}
          </TooltipProvider>
        </nav>

        {/* Logout */}
        <div className="absolute bottom-4 left-0 right-0 px-3">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className={cn(
                    "w-full rounded-xl transition-all duration-200",
                    sidebarOpen 
                      ? "justify-start px-4 py-3" 
                      : "justify-center px-3 py-3",
                    "text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300",
                    "hover:bg-red-50 dark:hover:bg-red-900/20"
                  )}
                >
                  <LogOut size={20} />
                  {sidebarOpen && <span className="ml-3">Logout</span>}
                </Button>
              </TooltipTrigger>
              {!sidebarOpen && (
                <TooltipContent side="right" className="bg-gray-900 text-white border-0">
                  Logout
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={cn(
          "transition-all duration-300 min-h-screen",
          !isMobile && (sidebarOpen ? "lg:ml-72" : "lg:ml-24")
        )}
      >
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50">
          {/* Gradient Decoration */}
          <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

          <div className="flex items-center justify-between px-4 lg:px-6 py-3">
            {/* Left Section */}
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="lg:flex dark:text-gray-300 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl"
              >
                <Menu size={20} />
              </Button>

              {/* Breadcrumb / Current Page */}
              <div className="hidden md:flex items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-lg bg-gradient-to-r flex items-center justify-center",
                  currentPage.color
                )}>
                  <currentPage.icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {currentPage.name}
                </span>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              <DarkModeToggle />

              {/* User Menu with Dropdown */}
              <div className="relative flex items-center gap-3 pl-2 border-l border-gray-200 dark:border-gray-700">
                <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
                  <DropdownMenuTrigger asChild>
                    <div className="flex items-center gap-3 cursor-pointer group">
                      <div className="hidden md:block text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          Sacad Ahmed
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">sacad@gmail.com</p>
                      </div>
                      <div className="relative">
                        <Avatar className="w-10 h-10 border-2 border-white dark:border-gray-700 shadow-lg cursor-pointer hover:opacity-80 transition-opacity ring-2 ring-transparent hover:ring-blue-500/50">
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
                            SA
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>
                      </div>
                    </div>
                  </DropdownMenuTrigger>
                  
                  <DropdownMenuContent 
                    align="end" 
                    className="w-80 p-0 overflow-hidden rounded-xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md"
                  >
                    {/* User Info Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-14 h-14 border-3 border-white shadow-xl">
                          <AvatarFallback className="bg-white/20 text-white text-xl font-bold">
                            SA
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-white font-semibold text-lg">Sacad Ahmed</p>
                          <p className="text-blue-100 text-sm">sacad@gmail.com</p>
                          <Badge className="mt-1 bg-white/20 text-white border-0 text-xs">
                            Officer
                          </Badge>
                        </div>
                      </div>
                    </div>

                 

                    {/* Menu Items */}
                    <div className="p-2">
                      <DropdownMenuGroup>
                     

                        <DropdownMenuItem 
                          onClick={handleSettings}
                          className="rounded-lg py-3 px-3 cursor-pointer hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 dark:hover:from-blue-900/20 dark:hover:to-cyan-900/20 transition-all"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                            <Settings className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 ml-3">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">Settings</p>
                            <p className="text-xs text-gray-500">Account preferences & security</p>
                          </div>
                        </DropdownMenuItem>

                    
                      </DropdownMenuGroup>

                      <DropdownMenuSeparator className="my-2" />

                      <DropdownMenuItem 
                        onClick={handleLogout}
                        className="rounded-lg py-3 px-3 cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-red-600 dark:text-red-400"
                      >
                        <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                          <LogOut className="w-4 h-4 text-red-600 dark:text-red-400" />
                        </div>
                        <div className="flex-1 ml-3">
                          <p className="text-sm font-medium">Logout</p>
                          <p className="text-xs text-red-500/70">Sign out of your account</p>
                        </div>
                      </DropdownMenuItem>
                    </div>

                    {/* Version Info */}
                    <div className="px-4 py-2 border-t border-gray-200/50 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-900/50">
                      <p className="text-xs text-center text-gray-500">Version 1.0.0 | © 2026 Officer Dashboard</p>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>

          {/* Quick Stats - Only on desktop when sidebar is collapsed */}
         
        </header>

        {/* Page Content with subtle gradient background */}
        <div className="relative">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/50 to-transparent dark:via-gray-800/20 pointer-events-none" />
          
          {/* Content */}
          <div className="relative p-4 lg:p-6">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Mobile Footer Navigation */}
      {isMobile && (
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-700/50 px-2 py-2">
          <div className="flex justify-around">
            {navigation.slice(0, 5).map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "flex flex-col items-center p-2 rounded-xl transition-colors",
                    isActive 
                      ? `bg-gradient-to-r ${item.color} text-white`
                      : "text-gray-600 dark:text-gray-400"
                  )}
                >
                  <item.icon size={20} />
                  <span className="text-xs mt-1">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};

export default Dashboard;