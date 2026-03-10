"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { fetchProducts, deleteProduct } from "@/app/services/productService";
import { Button } from "@/components/ui/button"
import ConfirmDialog from "./ConfirmDialog"
import { useState } from "react"
import { toast } from "react-hot-toast"

export default function ProductTable() {
  const queryClient = useQueryClient()
  const [open, setOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const { data: products = [] } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  })

  const mutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      toast.success("Product deleted")
      queryClient.invalidateQueries({ queryKey: ["products"] })
      setOpen(false)
    },
  })

  return (
    <>
      <div className="bg-white p-6 rounded shadow">
        <table className="w-full">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id} className="border-t">
                <td>{item.name}</td>
                <td>₹{item.price}</td>
                <td>
                  <Button
                    variant="destructive"
                    onClick={() => {
                      setSelectedId(item.id)
                      setOpen(true)
                    }}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={() => selectedId && mutation.mutate(selectedId)}
      />
    </>
  )
}