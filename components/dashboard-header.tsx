"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Bell,
  Search,
  Settings,
  User,
  LogOut,
  LayoutDashboard,
  FileText,
  Star,
  Users,
  Calendar,
  Activity,
  Home,
  MoreHorizontal,
  Database,
} from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useEffect, useState } from "react"

export default function DashboardHeader() {
  const [showMoreMenu, setShowMoreMenu] = useState(false)
  const [visibleItems, setVisibleItems] = useState(6)

  // Simular detección de ancho de pantalla para mostrar más o menos elementos
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleItems(0) // Solo íconos en móvil
      } else if (window.innerWidth < 768) {
        setVisibleItems(2) // Primeros 2 elementos en pantallas pequeñas
      } else if (window.innerWidth < 1024) {
        setVisibleItems(4) // Primeros 4 elementos en pantallas medianas
      } else {
        setVisibleItems(6) // Todos los elementos en pantallas grandes
        setShowMoreMenu(false)
      }

      // Mostrar menú "más" si no caben todos los elementos
      setShowMoreMenu(visibleItems < 6)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [visibleItems])

  const navItems = [
    { href: "/dashboard", icon: <LayoutDashboard className="h-4 w-4" />, label: "Dashboard" },
    { href: "/dashboard/data", icon: <Database className="h-4 w-4" />, label: "Gestión de Datos" },
    { href: "/dashboard/forms", icon: <FileText className="h-4 w-4" />, label: "Formularios" },
    { href: "/dashboard/prioritization", icon: <Star className="h-4 w-4" />, label: "Priorización" },
    { href: "/dashboard/ecis", icon: <Users className="h-4 w-4" />, label: "Equipos ECIS" },
    { href: "/dashboard/agenda-management", icon: <Calendar className="h-4 w-4" />, label: "Agendamiento" },
    { href: "/dashboard/follow-up", icon: <Activity className="h-4 w-4" />, label: "Seguimiento" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-full flex h-14 items-center">
        <div className="mr-4 flex pl-4">
          <Link href="/" className="mr-6">
            <Button variant="ghost" size="icon" className="h-8 w-8 ml-2">
              <Home className="h-5 w-5" />
              <span className="sr-only">Inicio</span>
            </Button>
          </Link>
          <nav className="flex items-center space-x-2 text-sm font-medium">
            {navItems.slice(0, visibleItems).map((item, index) => (
              <TooltipProvider key={index}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Link
                      href={item.href}
                      className="flex items-center space-x-1 px-2 py-1.5 rounded-md transition-colors hover:bg-muted"
                    >
                      {item.icon}
                      <span className="hidden sm:inline-block max-w-[70px] md:max-w-[100px] lg:max-w-none truncate">
                        {item.label}
                      </span>
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{item.label}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ))}

            {/* Menú desplegable para elementos que no caben */}
            {showMoreMenu && (
              <DropdownMenu>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Más opciones</span>
                        </Button>
                      </DropdownMenuTrigger>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Más opciones</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
                <DropdownMenuContent align="end">
                  {navItems.slice(visibleItems).map((item, index) => (
                    <DropdownMenuItem key={index} asChild>
                      <Link href={item.href} className="flex items-center">
                        {item.icon}
                        <span className="ml-2">{item.label}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2 pr-[1cm]">
          <div className="w-full flex-1 md:w-auto md:flex-none mr-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input
                type="search"
                placeholder="Buscar..."
                className="block h-9 w-full rounded-md border border-input bg-background py-2 pl-8 pr-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:w-[200px] lg:w-[300px]"
              />
            </div>
          </div>
          <Button variant="outline" size="icon">
            <Bell className="h-4 w-4" />
            <span className="sr-only">Notificaciones</span>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Settings className="h-4 w-4" />
                <span className="sr-only">Configuración</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Perfil</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Configuración</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Cerrar sesión</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder.svg?height=32&width=32" alt="Avatar" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">Juan Pérez</p>
                  <p className="text-xs leading-none text-muted-foreground">juan.perez@example.com</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Perfil</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Configuración</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Cerrar sesión</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
