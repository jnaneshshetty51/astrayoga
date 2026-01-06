'use client'

import { ShoppingBag, Package, Truck, AlertCircle, Search, Filter, Plus, MoreVertical } from 'lucide-react'
import { Button, Card, Input, Badge } from '@/components/ui'
import { MOCK_MARKETPLACE_PRODUCTS } from '@/lib/mock-data'

export default function MarketplacePage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-h2 text-text-primary">Marketplace Management</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Manage products, orders, and suppliers for the AstraYoga store.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" icon={Truck}>Manage Suppliers</Button>
                    <Button variant="primary" icon={Plus}>Add Product</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-6 bg-white border-white/20 shadow-md">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-sage-tint rounded-xl">
                            <Package className="h-6 w-6 text-sage-deep" />
                        </div>
                        <div>
                            <p className="text-label text-text-secondary">Open Orders</p>
                            <p className="text-h3 text-text-primary">84</p>
                        </div>
                    </div>
                </Card>
                <Card className="p-6 bg-white border-white/20 shadow-md">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-sage-tint rounded-xl">
                            <ShoppingBag className="h-6 w-6 text-sage-deep" />
                        </div>
                        <div>
                            <p className="text-label text-text-secondary">Monthly Sales</p>
                            <p className="text-h3 text-text-primary">₹12.4L</p>
                        </div>
                    </div>
                </Card>
                <Card className="p-6 bg-white border-white/20 shadow-md">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-status-warning/10 rounded-xl">
                            <AlertCircle className="h-6 w-6 text-status-warning" />
                        </div>
                        <div>
                            <p className="text-label text-text-secondary">Low Stock Items</p>
                            <p className="text-h3 text-text-primary text-status-warning">12</p>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Products Table */}
            <Card className="overflow-hidden border-white/20 shadow-xl">
                <div className="p-4 border-b border-sage/10 bg-sage-tint/30 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <h3 className="text-h3 text-text-primary">Inventory Catalog</h3>
                    <div className="relative w-full md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
                        <Input className="pl-10" placeholder="Search products..." />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-sage-tint/10">
                                <th className="px-6 py-4 text-label text-text-secondary">Product</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Category</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Price</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Stock</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Status</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Supplier</th>
                                <th className="px-6 py-4 text-label text-text-secondary text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-sage/5">
                            {MOCK_MARKETPLACE_PRODUCTS.map((product) => (
                                <tr key={product.id} className="hover:bg-sage-tint/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 bg-sand rounded-lg flex items-center justify-center">
                                                <Package className="h-5 w-5 text-text-secondary" />
                                            </div>
                                            <p className="text-body font-medium text-text-primary">{product.name}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge variant="neutral">{product.category}</Badge>
                                    </td>
                                    <td className="px-6 py-4 text-body-sm text-text-primary">₹{product.price.toLocaleString()}</td>
                                    <td className="px-6 py-4 text-body-sm text-text-primary">{product.stock}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant={product.status === 'In Stock' ? 'success' : product.status === 'Low Stock' ? 'warning' : 'error'}>
                                            {product.status}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 text-body-sm text-text-secondary">{product.supplier}</td>
                                    <td className="px-6 py-4 text-right">
                                        <Button variant="ghost" size="sm" icon={MoreVertical} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    )
}
