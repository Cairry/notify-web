"use client"
import {
    BookOpen,
    Bookmark,
    ChevronDown,
    FileText,
    Grid,
    Home,
    Layers,
    Search,
    Settings,
    Users,
    Wand2,
    X,
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import {cn, HandleApiError} from "@/lib/utils"
import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { HelloApi } from "@/api/hello";
import { Hello } from '@/types/hello'
import { useToast } from "@/hooks/use-toast"

export interface SidebarSubItem {
  title: string;
  url: string;
  badge?: string;
}

export interface SidebarItem {
  title: string;
  icon: React.ReactNode;
  isActive?: boolean;
  badge?: string;
  items?: SidebarSubItem[];
  url?: string;
}

export const sidebarItems: SidebarItem[] = [
    {
        title: "Home",
        icon: <Home />,
        url: "/",
    },
    {
        title: "Apps",
        icon: <Grid />,
        items: [
            { title: "All Apps", url: "#" },
            { title: "Recent", url: "#" },
            { title: "Updates", url: "#" },
            { title: "Installed", url: "#" },
        ],
    },
    {
        title: "Files",
        icon: <FileText />,
        items: [
            { title: "Recent", url: "/files" },
            { title: "Shared with me", url: "#" },
            { title: "Favorites", url: "#" },
            { title: "Trash", url: "#" },
        ],
    },
    {
        title: "Projects",
        icon: <Layers />,
        items: [
            { title: "Active Projects", url: "#" },
            { title: "Archived", url: "#" },
            { title: "Templates", url: "#" },
        ],
    },
    {
        title: "Resources",
        icon: <Bookmark />,
        items: [
            { title: "Stock Photos", url: "#" },
            { title: "Fonts", url: "#" },
            { title: "Icons", url: "#" },
            { title: "Templates", url: "#" },
        ],
    },
]

export function Sidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})
  const pathname = usePathname()
  const [activeMenu, setActiveMenu] = useState<string>(sidebarItems[0]?.title || "")
  const { theme, setTheme } = useTheme()
  const { toast } = useToast()
  const toggleExpanded = (title: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

    // 获取所有数据
    const handleList = async () => {
        try {
            const params:Hello = {
                username: "zux",
            }
            await HelloApi(params)
        } catch (error) {
            // @ts-ignore
            HandleApiError(error, toast)
        }
    };

  useEffect(() => {
      handleList()
  }, [])

  return (
    <>
      {/* Sidebar - Desktop */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden w-64 transform border-r bg-background transition-transform duration-300 ease-in-out md:block",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="p-4 flex items-center gap-3 justify-between">
            <div className="flex items-center gap-3">
              <div className="flex aspect-square size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 text-white">
                <Wand2 className="size-5" />
              </div>
              <div>
                <h2 className="font-semibold">Designali</h2>
                <p className="text-xs text-muted-foreground">Creative Suite</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark") }>
              {theme === "dark" ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="5"></circle>
                      <line x1="12" y1="1" x2="12" y2="3"></line>
                      <line x1="12" y1="21" x2="12" y2="23"></line>
                      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                      <line x1="1" y1="12" x2="3" y2="12"></line>
                      <line x1="21" y1="12" x2="23" y2="12"></line>
                      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                  </svg>
              ) : (
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              )}
            </Button>
          </div>

          <div className="px-3 py-2">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder="Search..." className="w-full rounded-2xl bg-muted pl-9 pr-4 py-2" />
            </div>
          </div>

          <ScrollArea className="flex-1 px-3 py-2">
            <div className="space-y-1">
              {sidebarItems.map((item: SidebarItem) => (
                <div key={item.title} className="mb-1">
                  {item.url ? (
                    <Link
                      href={item.url}
                      className={cn(
                        "flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium transition-colors",
                        pathname === item.url ? "bg-primary/10 text-primary" : "hover:bg-muted"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        {item.icon}
                        <span>{item.title}</span>
                      </div>
                      {item.badge && (
                        <Badge variant="outline" className="ml-auto rounded-full px-2 py-0.5 text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  ) : (
                    <button
                      className={cn(
                        "flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium",
                        "hover:bg-muted"
                      )}
                      onClick={() => item.items && toggleExpanded(item.title)}
                    >
                      <div className="flex items-center gap-3">
                        {item.icon}
                        <span>{item.title}</span>
                      </div>
                      {item.badge && (
                        <Badge variant="outline" className="ml-auto rounded-full px-2 py-0.5 text-xs">
                          {item.badge}
                        </Badge>
                      )}
                      {item.items && (
                        <ChevronDown
                          className={cn(
                            "ml-2 h-4 w-4 transition-transform",
                            expandedItems[item.title] ? "rotate-180" : "",
                          )}
                        />
                      )}
                    </button>
                  )}
                  {item.items && expandedItems[item.title] && (
                    <div className="mt-1 ml-6 space-y-1 border-l pl-3">
                      {item.items.map((subItem: SidebarSubItem) => (
                        <Link
                          key={subItem.title}
                          href={subItem.url}
                          className={cn(
                            "flex items-center justify-between rounded-2xl px-3 py-2 text-sm transition-colors",
                            pathname === subItem.url ? "bg-primary/10 text-primary" : "hover:bg-muted"
                          )}
                        >
                          {subItem.title}
                          {subItem.badge && (
                            <Badge variant="outline" className="ml-auto rounded-full px-2 py-0.5 text-xs">
                              {subItem.badge}
                            </Badge>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="border-t p-3">
            <div className="space-y-1">
              <button className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium hover:bg-muted">
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </button>
              <button className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium hover:bg-muted">
                <div className="flex items-center gap-3">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <span>John Doe</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}