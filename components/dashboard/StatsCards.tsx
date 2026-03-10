import { Card, CardContent } from "@/components/ui/card"

export default function StatsCards() {
  const stats = [
    { title: "Products", value: 120 },
    { title: "Orders", value: 300 },
    { title: "Revenue", value: "₹2,50,000" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {stats.map((item) => (
        <Card key={item.title}>
          <CardContent className="p-6">
            <p className="text-gray-500">{item.title}</p>
            <h2 className="text-2xl font-bold">{item.value}</h2>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}