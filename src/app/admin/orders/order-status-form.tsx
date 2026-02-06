"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { updateOrderStatus } from "@/lib/api/orders";
import { toast } from "sonner";
import type { Order } from "@/types";

interface OrderStatusFormProps {
    orderId: string;
    currentStatus: Order["status"];
}

export function OrderStatusForm({ orderId, currentStatus }: OrderStatusFormProps) {
    const [status, setStatus] = useState(currentStatus);
    const [isUpdating, setIsUpdating] = useState(false);

    const handleStatusChange = async (newStatus: string) => {
        setIsUpdating(true);
        setStatus(newStatus as Order["status"]);

        const result = await updateOrderStatus(orderId, newStatus as Order["status"]);

        if (result.error) {
            toast.error(result.error);
            setStatus(currentStatus);
        } else {
            toast.success("Order status updated");
        }

        setIsUpdating(false);
    };

    return (
        <div className="relative">
            {isUpdating && (
                <div className="absolute inset-0 flex items-center justify-center bg-background/50 z-10">
                    <Loader2 className="h-4 w-4 animate-spin" />
                </div>
            )}
            <Select value={status} onValueChange={handleStatusChange} disabled={isUpdating}>
                <SelectTrigger className="w-[130px]">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
}
