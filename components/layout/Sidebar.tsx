export default function Sidebar() {
  return (
    <div className="hidden md:flex w-64 bg-white border-r p-6">
      <div className="space-y-4">
        <p className="font-semibold">Dashboard</p>
        <p>Products</p>
        <p>Orders</p>
        <p>Customers</p>
      </div>
    </div>
  )
}