"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

// Sample categories data
const categories = [
    { id: "1", name: "Jerseys", slug: "jerseys", productCount: 12 },
    { id: "2", name: "Footwares", slug: "footwares", productCount: 48 },
    { id: "3", name: "Accessories", slug: "accessories", productCount: 24 },
    { id: "4", name: "Equipments", slug: "equipments", productCount: 18 },
];

export default function AdminCategoriesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Categories</h1>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Add Category
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Category</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Category Name</Label>
                                <Input placeholder="Enter category name" />
                            </div>
                            <div className="space-y-2">
                                <Label>Slug</Label>
                                <Input placeholder="category-slug" />
                            </div>
                            <Button className="w-full">Save Category</Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Categories Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((category) => (
                    <div
                        key={category.id}
                        className="bg-background rounded-xl border p-6 space-y-4"
                    >
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="font-semibold text-lg">{category.name}</h3>
                                <p className="text-sm text-muted-foreground">
                                    {category.productCount} products
                                </p>
                            </div>
                            <div className="flex gap-1">
                                <Button variant="ghost" size="icon">
                                    <Pencil className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="icon" className="text-destructive">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        <div className="h-24 bg-muted rounded-lg flex items-center justify-center text-muted-foreground text-sm">
                            Category Image
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Slug: /{category.slug}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
