"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Edit2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/components/providers/auth-context";
import { updateUserProfile } from "@/lib/api/user";
import { toast } from "sonner";
import { ProfileLoading } from "./loading";

export default function AccountPage() {
    const router = useRouter();

    const { user, profile, isLoading: authLoading, refreshUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [editData, setEditData] = useState({
        name: "",
        phone: "",
        address: "",
    });

    useEffect(() => {
        if (profile) {
            setEditData({
                name: profile.name || "",
                phone: profile.phone || "",
                address: profile.address || "",
            });
        }
    }, [profile]);

    const handleSaveProfile = async () => {
        setIsSaving(true);
        const result = await updateUserProfile(editData);

        if (result.error) {
            toast.error(result.error);
        } else {
            toast.success("Profile updated!");
            await refreshUser();
            setIsEditing(false);
        }
        setIsSaving(false);
    };

    // ... inside component ...

    useEffect(() => {
        if (!authLoading && !user) {
            router.push("/login?redirect=/account");
        }
    }, [user, authLoading, router]);

    if (authLoading) {
        return <ProfileLoading />;
    }

    if (!user) {
        return null;
    }

    return (
        <div className="w-full">
            <h1 className="text-3xl font-bold mb-8">Profile</h1>

            <div className="border rounded-xl p-6 bg-card">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold">Profile Information</h2>
                    {!isEditing && (
                        <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                            <Edit2 className="h-4 w-4 mr-2" />
                            Edit
                        </Button>
                    )}
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <Label>Email</Label>
                        <Input
                            value={user.email || ""}
                            disabled
                            className="bg-muted"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Full Name</Label>
                        <Input
                            value={isEditing ? editData.name : (profile?.name || "")}
                            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                            disabled={!isEditing}
                            placeholder="Enter your full name"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Phone</Label>
                        <Input
                            value={isEditing ? editData.phone : (profile?.phone || "")}
                            onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                            disabled={!isEditing}
                            placeholder="Enter your phone number"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Address</Label>
                        <Input
                            value={isEditing ? editData.address : (profile?.address || "")}
                            onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                            disabled={!isEditing}
                            placeholder="Enter your address"
                        />
                    </div>

                    {isEditing && (
                        <div className="flex gap-2 pt-4">
                            <Button onClick={handleSaveProfile} disabled={isSaving}>
                                {isSaving ? (
                                    <>
                                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    "Save Changes"
                                )}
                            </Button>
                            <Button variant="outline" onClick={() => setIsEditing(false)}>
                                Cancel
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
