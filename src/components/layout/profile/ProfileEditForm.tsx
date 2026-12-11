"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { Camera, HelpCircle, Loader2, Save, Trash2, X } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toast";

import {
  FormValues,
  UpdateUserSchema,
} from "@/validation/form/user/UpdateUserValidation";
import { ProfileEditFormProps } from "@/types/user/User.type";
import { UpdateUserHook } from "@/hooks/profile.hook";
import { useQueryClient } from "@tanstack/react-query";

export default function ProfileEditForm({
  open,
  onOpenChange,
  data,
  onSuccess,
}: ProfileEditFormProps) {
  const { mutate: updateProfile, isPending: isLoading } = UpdateUserHook();

  // Local state for preview image
  const [preview, setPreview] = useState<string | null>(
    data.profileImage || null,
  );
  const [blobToRevoke, setBlobToRevoke] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isDirty },
  } = useForm<FormValues>({
    resolver: zodResolver(UpdateUserSchema),
    defaultValues: {
      name: data.name || "",
      address: data.address || "",
      phone: data.phone || "",
      areaId: data.areaId || "",
    },
  });

  // Revoke blob URL on unmount or new selection to prevent memory leaks
  useEffect(() => {
    return () => {
      if (blobToRevoke) {
        URL.revokeObjectURL(blobToRevoke);
      }
    };
  }, [blobToRevoke]);

  // Sync state when dialog opens or data updates
  useEffect(() => {
    if (open) {
      reset({
        name: data.name || "",
        address: data.address || "",
        phone: data.phone || "",
        areaId: data.areaId || "",
      });
      setPreview(data.profileImage || null);
    }
  }, [open, data, reset]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size (<= 2MB)
    if (file.size > 2 * 1024 * 1024) {
      toast.add({
        title: "File too large",
        description: "Please upload an image smaller than 2MB.",
        type: "error",
      });
      return;
    }

    if (blobToRevoke) {
      URL.revokeObjectURL(blobToRevoke);
    }

    const objectUrl = URL.createObjectURL(file);
    setBlobToRevoke(objectUrl);
    setPreview(objectUrl);
  };

  const handleRemoveImage = () => {
    if (blobToRevoke) {
      URL.revokeObjectURL(blobToRevoke);
      setBlobToRevoke(null);
    }
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    // Also clear the file in form values
    setValue("profileImage", undefined as unknown as FileList);
  };

  const handleClose = () => {
    if (isLoading) return;
    if (blobToRevoke) {
      URL.revokeObjectURL(blobToRevoke);
      setBlobToRevoke(null);
    }
    onOpenChange(false);
  };

  const onSubmit = async (values: FormValues) => {
    try {
      const formData = new FormData();

      const payload = {
        name: values.name.trim(),
        address: values.address.trim(),
        phone: values.phone.trim(),
        areaId: values.areaId.trim(),
      };

      formData.append("data", JSON.stringify(payload));

      const file = values.profileImage?.[0];
      if (file) {
        formData.append("profileImage", file);
      }

      updateProfile(formData, {
        onSuccess: async () => {
          onSuccess({
            ...payload,
            profileImage: preview || "",
          });
          await queryClient.invalidateQueries({
            queryKey: ["user"],
          });
          toast.add({
            title: "Profile Synchronized",
            description: "Your consumer account records have been updated.",
            type: "success",
          });

          handleClose();
        },
        onError: (error: Error) => {
          toast.add({
            title: "Sync Failed",
            description:
              error.message || "Failed to update profile. Please try again.",
            type: "error",
          });
        },
      });
    } catch {
      toast.add({
        title: "Unexpected Error",
        description: "An unexpected error occurred while preparing form data.",
        type: "error",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg border-border/80">
        <DialogHeader className="space-y-1">
          <DialogTitle className="text-lg font-bold tracking-tight">
            Edit Consumer Record
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Update personal contact and feeder zone details for outage alerts.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-1">
          {/* Avatar Upload Container */}
          <div className="flex items-center gap-4 rounded-xl border border-dashed border-border/80 p-3 bg-muted/20">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border bg-muted">
              {preview ? (
                <Image
                  src={preview}
                  alt="Profile"
                  fill
                  className="object-cover"
                  unoptimized={preview.startsWith("blob:")}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-mono text-sm font-semibold text-muted-foreground">
                  NO IMG
                </div>
              )}
            </div>

            <div className="flex-1 space-y-1">
              <p className="text-xs font-medium text-foreground">
                Avatar Image
              </p>
              <p className="text-[11px] text-muted-foreground">
                PNG, JPG or WebP up to 2MB.
              </p>
              <div className="flex items-center gap-2 pt-1">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="h-7 text-xs gap-1.5"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="size-3" />
                  Change Photo
                </Button>

                {preview && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-7 text-xs text-destructive hover:bg-destructive/10 gap-1"
                    onClick={handleRemoveImage}
                  >
                    <Trash2 className="size-3" />
                    Remove
                  </Button>
                )}
              </div>

              {/* Hidden File Input */}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                {...register("profileImage", {
                  onChange: handleImageChange,
                })}
                ref={(e) => {
                  register("profileImage").ref(e);

                  fileInputRef.current = e;
                }}
              />
            </div>
          </div>

          {/* Form Fields: 2 Columns for Full Name & Phone */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="text-xs font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                placeholder="e.g. Mahfuzur Rahman"
                className="h-9 text-sm"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-[11px] font-medium text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone" className="text-xs font-medium">
                Alert Phone Number
              </Label>
              <Input
                id="phone"
                placeholder="+880 1700-000000"
                className="h-9 text-sm font-mono"
                {...register("phone")}
              />
              {errors.phone && (
                <p className="text-[11px] font-medium text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          {/* Area / Feeder ID with Helper Explanation */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label
                htmlFor="areaId"
                className="text-xs font-medium flex items-center gap-1.5"
              >
                Substation Feeder Code (Area ID)
              </Label>
              <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                <HelpCircle className="size-3" /> See your electricity bill
              </span>
            </div>
            <Input
              id="areaId"
              placeholder="e.g. F-102-DHN or ZONE-B"
              className="h-9 text-sm font-mono "
              {...register("areaId")}
            />
            {errors.areaId ? (
              <p className="text-[11px] font-medium text-destructive">
                {errors.areaId.message}
              </p>
            ) : (
              <p className="text-[11px] text-muted-foreground">
                Matches your premise to the rotational load-shedding scheduling
                algorithm.
              </p>
            )}
          </div>

          {/* Service Address */}
          <div className="space-y-1.5">
            <Label htmlFor="address" className="text-xs font-medium">
              Premise Service Address
            </Label>
            <Input
              id="address"
              placeholder="House/Plot, Road, Sector, City"
              className="h-9 text-sm"
              {...register("address")}
            />
            {errors.address && (
              <p className="text-[11px] font-medium text-destructive">
                {errors.address.message}
              </p>
            )}
          </div>

          <DialogFooter className="gap-2 sm:gap-0 pt-3 border-t border-border/40">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isLoading}
              className="h-9 text-xs"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={isLoading || !isDirty}
              className="h-9 text-xs gap-1.5 shadow-xs"
            >
              {isLoading ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" />
                  Saving Records...
                </>
              ) : (
                <>
                  <Save className="size-3.5" />
                  Save Changes
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
