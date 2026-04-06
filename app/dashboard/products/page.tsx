"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import { products as initialProducts } from "@/data/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ProductsPage() {
  const [products, setProducts] = useState( initialProducts);
  const [name, setName] = useState("");

  const addProduct = () => {
    setProducts([
      ...products,
      { id: Date.now().toString(), name, price: 0, stock: 0, category:"" },
    ]);
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1>Products</h1>

        <Dialog>
          <DialogTrigger asChild>
            <Button>Add Product</Button>
          </DialogTrigger>

          <DialogContent>
            <Input
              placeholder="Product name"
              onChange={(e) => setName(e.target.value)}
            />

            <Button onClick={addProduct}>Save</Button>
          </DialogContent>
        </Dialog>
      </div>

     <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Stock</TableHead>
            <TableHead>Category</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id}>
              <TableCell>{p.name}</TableCell>
              <TableCell>₹{p.price}</TableCell>
              <TableCell>{p.stock}</TableCell>
              <TableCell>{p.category}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}