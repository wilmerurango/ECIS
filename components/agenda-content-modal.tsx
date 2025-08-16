"use client"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import ECISPage from "@/app/dashboard/ecis/page"
import RoutesPage from "@/app/dashboard/routes/page"
import SchedulingPage from "@/app/dashboard/scheduling/page"
import FollowUpPage from "@/app/dashboard/follow-up/page"

interface AgendaContentModalProps {
  isOpen: boolean
  onClose: () => void
  contentType: "ecis" | "routes" | "scheduling" | "follow-up"
}

export function AgendaContentModal({ isOpen, onClose, contentType }: AgendaContentModalProps) {
  // Función para renderizar el contenido según el tipo
  const renderContent = () => {
    switch (contentType) {
      case "ecis":
        return <ECISPage />
      case "routes":
        return <RoutesPage />
      case "scheduling":
        return <SchedulingPage />
      case "follow-up":
        return <FollowUpPage />
      default:
        return <div>Contenido no disponible</div>
    }
  }

  // Obtener el título según el tipo de contenido
  const getTitle = () => {
    switch (contentType) {
      case "ecis":
        return "Equipos de Cuidado Integral en Salud (ECIS)"
      case "routes":
        return "Rutas de Visita"
      case "scheduling":
        return "Agendamiento de Visitas"
      case "follow-up":
        return "Seguimiento de Visitas"
      default:
        return "Gestión de Agendas"
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[90vw] max-h-[90vh] w-full overflow-hidden flex flex-col p-0">
        <DialogHeader className="px-6 py-4 border-b flex flex-row items-center justify-between">
          <DialogTitle>{getTitle()}</DialogTitle>
        </DialogHeader>
        <div className="flex-1 overflow-auto p-6">{renderContent()}</div>
      </DialogContent>
    </Dialog>
  )
}
