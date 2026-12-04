"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard, BarChart3,
    Users,
    BookOpen,
    Video,
    Award,
    Settings,
    MessageSquare,
    Calendar,
    Menu,
    X,
    LogOut,
    VideoIcon,
    Magnet,
    Briefcase,
    GraduationCap,
    Star,
    Image as ImageIcon,
    CreditCard,
    Ticket,
    Globe,
    FileCode2,
    ShieldCheck,
    Building2,
    Search,
    ChevronLeft,
    ChevronRight,
    UserCheck,
    PenLine,
    type LucideIcon
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { leadApi } from "@/lib/api"
import { useState, useEffect } from "react"

interface RouteConfig {
    label: string
    icon?: LucideIcon
    href: string
    permission?: string
    showLeadCounts?: boolean
    group?: string
    subRoutes?: { label: string; href: string }[]
}

type SidebarProps = React.HTMLAttributes<HTMLDivElement> & {
    isCollapsed?: boolean
    onToggleCollapse?: () => void
}

export function AdminSidebar({ className, isCollapsed = false, onToggleCollapse }: SidebarProps) {

    const pathname = usePathname()
    const { logout, hasPermission, user } = useAuth()
    const [isMobileOpen, setIsMobileOpen] = useState(false)
    const [leadCounts, setLeadCounts] = useState({ totalCount: 0, unreadCount: 0 })
    const [searchQuery, setSearchQuery] = useState("")

    const canViewLeads = hasPermission("VIEW_LEADS")
    const isViewingLeads =
        pathname === "/admin/leads" ||
        pathname.startsWith("/admin/leads/")

    const routes: RouteConfig[] = [
        
        { label: "Dashboard", href: "/admin", permission: "DASHBOARD" },
        { label: "Courses & Training",  href: "/admin/courses", permission: "COURSES"},
        { label: "Training Manager", href: "/admin/training" }, 
         { label: "Batches & Live Sessions",  href: "/admin/batches", permission: "BATCHES"},
          { label: "Live Classes", href: "/admin/live-classes" },
         { label: "Skillcasts", href: "/admin/skillcasts" },
          {  label: "Projects & Assessments", href: "/admin/projects", permission: "COURSES"}, 
         { label: "Assessments", href: "/admin/assessments" },
        { label: "Student Resources", href: "/admin/library", permission: "LIBRARY"},
        { label: "Certificates", href: "/admin/certificates" },
         { label: "Reviews", href: "/admin/reviews" },
          { label: "Jobs & Opportunities",  href: "/admin/jobs", permission: "JOBS"},
        {  label: "Partners", href: "/admin/companies", permission: "COMPANIES"}, 
          {  label: "Interviews",  href: "/admin/interviews", permission: "INTERVIEWS", },
         { label: "AI Interviews", href: "/admin/ai-interviews" },
        { label: "Finance & Revenue", href: "/admin/transactions", permission: "FINANCE"}, 
        { label: "Revenue Center", href: "/admin/revenue" },
       { label: "Coupons", href: "/admin/coupons" },
      { label: "User Management", href: "/admin/users", permission: "ADMIN"},
     { label: "All Users", href: "/admin/users" },
     { label: "Students", href: "/admin/students" },
      { label: "Users & Roles", href: "/admin/roles" },
         { label: "Blogs", href: "/admin/blogs/dashboard" },
         { label: "Events & Webinars", href: "/admin/events" },
       { label: "Gallery", href: "/admin/gallery" },
           { label: "Success Stories", href: "/admin/success-stories" },
        {  label: "Settings & Compliance", href: "/admin/settings", permission: "SETTINGS"},]

    const availableRoutes = routes.filter(route => {
        if (route.permission && !hasPermission(route.permission)) return false
        if (searchQuery) {
            return route.label.toLowerCase().includes(searchQuery.toLowerCase())
        }
        return true
    })

    useEffect(() => {
        if (isMobileOpen) {
            setTimeout(() => setIsMobileOpen(false), 0)
        }
    }, [isMobileOpen, pathname])

    useEffect(() => {
        if (!canViewLeads) return

        let isMounted = true

        const loadLeadCounts = async () => {
            try {
                const res = await leadApi.getCounts()

                if (!isMounted) return

                setLeadCounts({
                    totalCount: res.data.totalCount ?? 0,
                    unreadCount: isViewingLeads ? 0 : (res.data.unreadCount ?? 0)
                })
            } catch (error) {
                if (!isMounted) return
                console.error("Failed to load lead counts:", error)
            }
        }

        loadLeadCounts()

        const intervalId = window.setInterval(loadLeadCounts, 30000)
        window.addEventListener("lead-counts:refresh", loadLeadCounts)

        return () => {
            isMounted = false
            window.clearInterval(intervalId)
            window.removeEventListener("lead-counts:refresh", loadLeadCounts)
        }
    }, [canViewLeads, isViewingLeads])

    return (
        <>
            {/* Mobile Toggle */}
            <div className="md:hidden fixed top-4 right-4 z-[9999]">
                <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                >
                    {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </Button>
            </div>

            {/* Sidebar */}
            <div
                className={cn(
                    "fixed left-0 top-0 z-40 h-screen border-r bg-background/95 backdrop-blur-xl flex flex-col transition-all duration-300 md:translate-x-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] dark:shadow-[4px_0_24px_rgba(0,0,0,0.2)]",
                    isCollapsed ? "w-20" : "w-64",
                    isMobileOpen ? "translate-x-0 w-64" : "-translate-x-full",
                    className
                )}
            >
                {/* Header */}
                <div className={cn("px-4 py-4 border-b border-border flex flex-shrink-0 items-center h-16 bg-card", isCollapsed ? "justify-center" : "justify-between")}>
                    {!isCollapsed && (
                        <div className="overflow-hidden">
                            <h2 className="text-xl font-bold text-primary truncate">Admin Panel</h2>
                            <p className="text-xs text-muted-foreground truncate">
                                {user?.systemRole?.name ?? user?.role?.replace(/_/g, ' ')}
                            </p>
                        </div>
                    )}
                    {onToggleCollapse && (
                        <Button 
                            variant="outline" 
                            size="icon" 
                            onClick={onToggleCollapse} 
                            className="shrink-0 hidden md:flex h-8 w-8 ml-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700" 
                            title="Toggle Sidebar"
                        >
                            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                        </Button>
                    )}
                </div>

                {/* Search Bar - Frozen at Top */}
                {!isCollapsed && (
                    <div className="p-3 flex-shrink-0 bg-card border-b border-border/50">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search menus..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="h-9 w-full rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 pl-9 pr-8 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary placeholder:text-slate-500"
                            />
                            {searchQuery && (
                                <button 
                                    onClick={() => setSearchQuery("")}
                                    className="absolute right-2.5 top-2.5 text-muted-foreground hover:text-foreground rounded-full hover:bg-muted p-0.5 transition-colors"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {/* Scrollable Menu ✅ */}
                <div className="p-3 flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
                    <nav className="space-y-1 pb-6">
                        {Object.entries(
                            availableRoutes.reduce((acc, route) => {
                                const group = route.group || 'Overview'
                                if (!acc[group]) acc[group] = []
                                acc[group].push(route)
                                return acc
                            }, {} as Record<string, RouteConfig[]>)
                        ).map(([group, groupRoutes]) => (
                            <div key={group} className="mb-5">
                                {!isCollapsed && (
                                    <h3 className="px-3 text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-2.5">
                                        {group}
                                    </h3>
                                )}
                                {groupRoutes.map((route) => {
                                    const isActive =
                                        pathname === route.href ||
                                        (route.href !== "/admin" && pathname.startsWith(route.href + "/")) ||
                                        (route.subRoutes && route.subRoutes.some(subRoute => pathname === subRoute.href || pathname.startsWith(subRoute.href + "/")))

                                    return (
                                        <div key={route.href}>
                                            <Link
                                                href={route.href}
                                                className={cn(
                                                    "text-sm flex items-center justify-between gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group relative",
                                                    isActive
                                                        ? "text-primary bg-primary/10 font-semibold"
                                                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800"
                                                )}
                                            >
                                                <span className="flex min-w-0 items-center relative z-10">
                                                    {route.icon && <route.icon className={cn("h-4 w-4 flex-shrink-0 transition-colors duration-200", isCollapsed ? "mx-auto" : "mr-3", isActive ? "text-primary" : "text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300")} />}
                                                    {!isCollapsed && <span className="truncate tracking-tight">{route.label}</span>}
                                                </span>

                                                {route.showLeadCounts && canViewLeads && !isCollapsed && leadCounts.unreadCount > 0 && (
                                                    <span className="ml-auto flex items-center gap-2">
                                                        <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                                                            {leadCounts.unreadCount > 99 ? "99+" : leadCounts.unreadCount}
                                                        </span>
                                                    </span>
                                                )}
                                            </Link>



                                            {/* Sub Routes Rendering */}
                                            {route.subRoutes && route.subRoutes.length > 0 && isActive && !isCollapsed && (
                                                <div className="ml-8 mt-1 mb-3 space-y-0.5 border-l border-slate-200 dark:border-slate-800 pl-3 py-1">
                                                    {route.subRoutes.map(subRoute => (
                                                        <Link
                                                            key={subRoute.href}
                                                            href={subRoute.href}
                                                            className={cn(
                                                                "block text-[13px] py-1.5 px-2 rounded-md transition-colors duration-200",
                                                                pathname === subRoute.href 
                                                                    ? "text-primary font-medium bg-primary/5" 
                                                                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800"
                                                            )}
                                                        >
                                                            {subRoute.label}
                                                        </Link>
                                                    ))}
                                                </div>
                                            )}

                                        </div>
                                    )
                                })}
                            </div>
                        ))}
                    </nav>
                </div>

                {/* Smart Footer Toggle */}
                {onToggleCollapse && (
                    <div className="border-t border-border p-3 flex-shrink-0 bg-card hidden md:block">
                        <Button 
                            variant="ghost" 
                            className={cn("w-full flex items-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all dark:hover:bg-slate-800 dark:hover:text-slate-100", isCollapsed ? "justify-center px-0" : "justify-start px-2")}
                            onClick={onToggleCollapse} 
                            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                        >
                            {isCollapsed ? (
                                <ChevronRight className="h-4 w-4" />
                            ) : (
                                <>
                                    <ChevronLeft className="h-4 w-4 mr-2" />
                                    <span className="font-medium text-sm">Collapse Sidebar</span>
                                </>
                            )}
                        </Button>
                    </div>
                )}
            </div>

            {/* Mobile Overlay */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30 md:hidden"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}
        </>
    )
}