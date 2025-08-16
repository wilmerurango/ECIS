"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle, ChevronLeft } from "lucide-react"
import Link from "next/link"
import DashboardHeader from "@/components/dashboard-header"

export default function HousingEnvironmentRedirect() {
  const router = useRouter()

  useEffect(() => {
    // Redirigir a la página de caracterización familiar unificada después de un breve retraso
    const redirectTimer = setTimeout(() => {
      router.push("/dashboard/forms/family-characterization")
    }, 3000)

    return () => clearTimeout(redirectTimer)
  }, [router])

  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-6">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/forms">
              <ChevronLeft className="h-4 w-4" />
              <span>Volver a Formularios</span>
            </Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Formulario Actualizado</CardTitle>
            <CardDescription>El formulario de caracterización del entorno ha sido unificado.</CardDescription>
          </CardHeader>
          <CardContent>
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Este formulario ahora forma parte de la "Ficha Caracterización Familia y Entorno Completa". Será
                redirigido automáticamente en unos segundos.
              </AlertDescription>
            </Alert>
            <div className="mt-4">
              <Button asChild>
                <Link href="/dashboard/forms/family-characterization">Ir al formulario unificado</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
