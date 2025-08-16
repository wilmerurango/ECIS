import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowDown, ArrowUp } from "lucide-react"
import type { ReactNode } from "react"

interface StatsCardProps {
  title: string
  value: string
  description: string
  icon: ReactNode
  trend?: string
  trendDirection?: "up" | "down"
}

export default function StatsCard({ title, value, description, icon, trend, trendDirection = "up" }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <div className="flex items-center text-xs text-muted-foreground">
          {description}
          {trend && (
            <div className={`ml-2 flex items-center ${trendDirection === "up" ? "text-green-500" : "text-red-500"}`}>
              {trendDirection === "up" ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
              {trend}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
