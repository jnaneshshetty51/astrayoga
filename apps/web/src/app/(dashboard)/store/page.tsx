'use client'

import {
    ShoppingBag,
    Search,
    Filter,
    ArrowUpRight,
    Copy,
    Share2,
    Package,
    CheckCircle2,
    TrendingUp,
    Star,
    Info,
    Users,
    Loader2
} from 'lucide-react'
import { Card, Button, Input, Badge } from '@/components/ui'
import { useState } from 'react'
import { useStoreProducts, useRevenueStats } from '@/hooks/useMonetization'
import { useAuth } from '@/contexts/AuthContext'

export default function AffiliateStorePage() {
    const { user } = useAuth()
    const [searchQuery, setSearchQuery] = useState('')
    const { data: products, isLoading: productsLoading } = useStoreProducts(searchQuery)
    const { data: statsData, isLoading: statsLoading } = useRevenueStats()

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-h1 text-text-primary">Affiliate Store</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Standardize your retail revenue. Share products, we handle logistics, you earn commission.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" icon={Share2}>Share Store Link</Button>
                    <Button variant="primary" icon={ArrowUpRight} iconPosition="right">View Earnings</Button>
                </div>
            </div>

            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="p-4 border-none bg-white shadow-sm flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-sage/10 text-sage-deep">
                        <ShoppingBag className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-[10px] text-text-disabled uppercase font-bold tracking-wider">Total Sales</p>
                        <p className="text-h4 text-text-primary font-bold">
                            {statsLoading ? '...' : `₹${(statsData?.totalRevenue || 0).toLocaleString()}`}
                        </p>
                    </div>
                </Card>
                <Card className="p-4 border-none bg-white shadow-sm flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-amber-50 text-amber-500">
                        <TrendingUp className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-[10px] text-text-disabled uppercase font-bold tracking-wider">Commission</p>
                        <p className="text-h4 text-amber-600 font-bold">
                            {statsLoading ? '...' : `₹${(statsData?.storeCommissions || 0).toLocaleString()}`}
                        </p>
                    </div>
                </Card>
                <Card className="p-4 border-none bg-white shadow-sm flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-status-success/10 text-status-success">
                        <Package className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-[10px] text-text-disabled uppercase font-bold tracking-wider">Orders</p>
                        <p className="text-h4 text-text-primary font-bold">
                            {statsLoading ? '...' : (statsData?.withdrawalCount || 0)}
                        </p>
                    </div>
                </Card>
                <Card className="p-4 border-none bg-white shadow-sm flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-purple-50 text-purple-500">
                        <Users className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-[10px] text-text-disabled uppercase font-bold tracking-wider">Store Visits</p>
                        <p className="text-h4 text-text-primary font-bold">1,240</p>
                    </div>
                </Card>
            </div>

            {/* Info Banner */}
            <div className="p-4 rounded-2xl bg-sage text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
                <div className="flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                        <Star className="h-6 w-6" />
                    </div>
                    <div>
                        <p className="font-bold text-white">How it works</p>
                        <p className="text-body-xs text-sage-tint">AstraYoga manages inventory, shipping & returns. You get a flat commission on every sale from your link.</p>
                    </div>
                </div>
                <Button className="bg-white text-sage-deep hover:bg-sage-tint border-0 font-bold shrink-0 relative z-10">
                    Set Up Direct Deposit
                </Button>
            </div>

            {/* Product Feed */}
            <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h2 className="text-h3 text-text-primary font-bold">Curated Catalog</h2>
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:w-80">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
                            <Input
                                placeholder="Search products..."
                                className="pl-10 h-10 border-none bg-white shadow-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <Button variant="outline" className="shrink-0 h-10" icon={Filter}>Filter</Button>
                    </div>
                </div>

                {productsLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {Array(4).fill(0).map((_, i) => (
                            <div key={i} className="h-80 animate-pulse bg-sand/20 rounded-card" />
                        ))}
                    </div>
                ) : products && products.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <Card key={product.id} className="p-0 border-none bg-white shadow-lg group flex flex-col overflow-hidden">
                                <div className="relative h-48 overflow-hidden bg-sand">
                                    <img
                                        src={product.imageUrl || 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&w=300&q=80'}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <Badge className="absolute top-3 right-3 bg-white/80 backdrop-blur-md text-text-primary font-bold border-0">
                                        {product.category}
                                    </Badge>
                                </div>
                                <div className="p-5 flex-1 flex flex-col">
                                    <div className="flex items-center gap-1 mb-2">
                                        <Star className="h-3 w-3 text-amber-500 fill-amber-500" />
                                        <span className="text-[10px] font-bold text-text-primary">4.9 (128)</span>
                                    </div>
                                    <h4 className="font-bold text-text-primary group-hover:text-sage transition-colors line-clamp-2 mb-1">{product.name}</h4>
                                    <div className="mt-auto pt-4 space-y-3">
                                        <div className="flex items-center justify-between">
                                            <p className="text-h4 text-text-primary font-bold">₹{Number(product.price).toLocaleString()}</p>
                                            <div className="text-right">
                                                <p className="text-[10px] text-text-disabled uppercase font-bold tracking-wider">Your Earning</p>
                                                <p className="text-body-sm font-bold text-status-success">{product.commission}%</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm" className="flex-1 h-9" icon={Copy}>Link</Button>
                                            <Button variant="primary" size="sm" className="flex-1 h-9" icon={Share2}>Share</Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card className="p-12 text-center border-none bg-white">
                        <ShoppingBag className="h-12 w-12 text-text-disabled mx-auto mb-4" />
                        <h3 className="text-h4 text-text-primary font-bold">No products found</h3>
                        <p className="text-body-sm text-text-secondary mt-1">Try a different search term or check back later.</p>
                    </Card>
                )}
            </div>
        </div>
    )
}
