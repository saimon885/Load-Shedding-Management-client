/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
"use client";

import Image from "next/image";
import { useState, useTransition } from "react";
import {
  Bell,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Globe,
  Mail,
  MapPin,
  Phone,
  Radio,
  Shield,
  User,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import ProfileEditForm from "./ProfileEditForm";
import { ProfileData, ProfileProps } from "./profile.type";

const formatDate = (dateString?: string | null) => {
  if (!dateString) return "N/A";
  try {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(dateString));
  } catch {
    return "Invalid Date";
  }
};

const getInitials = (name?: string | null) => {
  if (!name?.trim()) return "PG";
  return name
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

export default function Profile({ data }: ProfileProps) {
  const [profile, setProfile] = useState<ProfileData | null>(data ?? null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  // const [copied, setCopied] = useState(false);

  // const handleCopyId = (id?: string) => {
  //   if (!id) return;
  //   navigator.clipboard.writeText(id);
  //   setCopied(true);
  //   setTimeout(() => setCopied(false), 2000);
  // };

  const handleProfileUpdate = (updatedData: {
    name: string;
    areaId: string;
    address: string;
    phone: string;
    profileImage: string;
  }) => {
    setProfile((prev) => ({
      ...prev,
      name: updatedData.name,
      areaId: updatedData.areaId,
      profile: {
        ...prev?.profile,
        address: updatedData.address,
        phone: updatedData.phone,
        profileImage: updatedData.profileImage,
      },
    }));
  };

  const isActive = profile?.status?.toUpperCase() === "ACTIVE";

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 pb-12">
      {/* Top Banner & Main Identity Card */}
      <Card className="overflow-hidden border-border/80 shadow-sm">
        {/* Subtle grid pattern banner for technical utility feel */}
        <div className="h-28 w-full border-b border-border/40 bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950/40 relative">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:16px_16px]" />
          <div className="absolute right-4 top-4 hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-mono text-slate-300 backdrop-blur">
            <Radio className="size-3 text-emerald-400 animate-pulse" />
            <span>Telemetry Link: Normal</span>
          </div>
        </div>

        <CardContent className="px-6 pb-6 pt-0 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between -mt-12 sm:-mt-14">
            {/* Avatar & Basic Info */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
              <div className="relative shrink-0">
                {profile?.profile?.profileImage ? (
                  <Image
                    src={profile.profile.profileImage}
                    alt={profile?.name || "Profile avatar"}
                    width={112}
                    height={112}
                    className="size-24 sm:size-28 rounded-2xl border-4 border-background object-cover shadow-md bg-muted"
                  />
                ) : (
                  <div className="flex size-24 sm:size-28 items-center justify-center rounded-2xl border-4 border-background bg-slate-900 font-mono text-2xl font-bold text-amber-400 shadow-md">
                    {getInitials(profile?.name)}
                  </div>
                )}

                {/* Status beacon */}
                <span
                  title={isActive ? "Account Active" : "Account Inactive"}
                  className={`absolute -bottom-1 -right-1 size-5 rounded-full border-2 border-background flex items-center justify-center ${
                    isActive ? "bg-emerald-500" : "bg-destructive"
                  }`}
                >
                  <span className="size-2 rounded-full bg-white" />
                </span>
              </div>

              <div className="space-y-1.5 pt-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    {profile?.name || "Power Consumer"}
                  </h1>

                  {profile?.emailVerified && (
                    <Badge
                      variant="outline"
                      className="border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] gap-1 py-0 px-2"
                    >
                      <CheckCircle2 className="size-3" /> Verified
                    </Badge>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                  <span>{profile?.email || "No email linked"}</span>
                  {/* {profile?.id && (
                    <>
                      <span>•</span>
                      <button
                        onClick={() => handleCopyId(profile.id)}
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-foreground transition-colors"
                        title="Click to copy Consumer ID"
                      >
                        ID: {profile.id.slice(0, 8)}...
                        {copied ? (
                          <Check className="size-3 text-emerald-500" />
                        ) : (
                          <Copy className="size-3" />
                        )}
                      </button>
                    </>
                  )} */}
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="w-full sm:w-auto">
              <Button
                onClick={() => setIsEditOpen(true)}
                variant="outline"
                className="w-full sm:w-auto gap-2 border-border shadow-xs hover:bg-accent"
              >
                <Edit3 className="size-4 text-muted-foreground" />
                Edit Profile
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grid Dispatch & Service Zone Details (Industry Specific) */}
      <Card className="border-border/70 shadow-xs">
        <CardHeader className="border-b border-border/40 py-4 px-6 bg-muted/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Zap className="size-4 text-amber-500" />
              <CardTitle className="text-sm font-semibold tracking-wide uppercase">
                Grid Connection & Load Dispatch Zone
              </CardTitle>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              Feeder Telemetry
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border/60 bg-card p-4">
              <p className="text-xs font-medium text-muted-foreground">Area</p>
              <p className="mt-2 font-mono text-base font-semibold tracking-tight text-foreground">
                {profile?.areaId || "UNASSIGNED"}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                {profile?.areaId
                  ? "Mapped to regional rotation queue"
                  : "Assign code to receive outage forecasts"}
              </p>
            </div>

            <div className="rounded-xl border border-border/60 bg-card p-4">
              <p className="text-xs font-medium text-muted-foreground">
                Load-Shedding Alerts
              </p>
              <div className="mt-2 flex items-center gap-2">
                <span className="flex size-2 rounded-full bg-emerald-500" />
                <p className="text-base font-semibold text-foreground">
                  SMS & Push Enabled
                </p>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Notifies 30 mins prior to scheduled cut
              </p>
            </div>

            <div className="rounded-xl border border-border/60 bg-card p-4">
              <p className="text-xs font-medium text-muted-foreground">
                Account Classification
              </p>
              <p className="mt-2 font-mono text-base font-semibold uppercase text-foreground">
                {profile?.role || "CONSUMER"}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Residential Tier 2 / 230V Single-Phase
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Details & Security Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Personal Details */}
        <Card className="lg:col-span-2 border-border/70 shadow-xs">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">
              Contact & Service Address
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Used for emergency dispatch, bill delivery, and technician
              routing.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-lg border border-border/40 p-3">
                <User className="size-4 mt-0.5 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-muted-foreground uppercase">
                    Registered Name
                  </p>
                  <p className="mt-0.5 text-sm font-medium truncate">
                    {profile?.name || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-border/40 p-3">
                <Mail className="size-4 mt-0.5 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-muted-foreground uppercase">
                    Primary Email
                  </p>
                  <p className="mt-0.5 text-sm font-medium truncate">
                    {profile?.email || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-border/40 p-3">
                <Phone className="size-4 mt-0.5 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-muted-foreground uppercase">
                    Alert Mobile Phone
                  </p>
                  <p className="mt-0.5 text-sm font-medium font-mono">
                    {profile?.profile?.phone || "Not linked"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-border/40 p-3">
                <MapPin className="size-4 mt-0.5 text-muted-foreground shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-muted-foreground uppercase">
                    Premise Address
                  </p>
                  <p className="mt-0.5 text-sm font-medium line-clamp-2">
                    {profile?.profile?.address || "No premise address logged"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security / System Access */}
        <Card className="border-border/70 shadow-xs">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold">
              Security & Access
            </CardTitle>
            <p className="text-xs text-muted-foreground">
              Session authentication audit details.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm py-1">
              <span className="text-muted-foreground flex items-center gap-2">
                <Globe className="size-4" /> Auth Provider
              </span>
              <span className="font-mono text-xs font-semibold capitalize bg-muted px-2 py-0.5 rounded">
                {profile?.authProvider || "Local Credentials"}
              </span>
            </div>

            <Separator />

            <div className="flex items-center justify-between text-sm py-1">
              <span className="text-muted-foreground flex items-center gap-2">
                <Calendar className="size-4" /> Enrolled Since
              </span>
              <span className="font-mono text-xs">
                {formatDate(profile?.createdAt)}
              </span>
            </div>

            <Separator />

            <div className="flex items-center justify-between text-sm py-1">
              <span className="text-muted-foreground flex items-center gap-2">
                <Shield className="size-4" /> Security State
              </span>
              <Badge
                variant="outline"
                className="border-border text-xs font-normal"
              >
                {isActive ? "Compliant" : "Flagged"}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit Modal */}
      <ProfileEditForm
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        data={{
          name: profile?.name || "",
          areaId: profile?.areaId || "",
          address: profile?.profile?.address || "",
          phone: profile?.profile?.phone || "",
          profileImage: profile?.profile?.profileImage || "",
        }}
        onSuccess={handleProfileUpdate}
      />
    </div>
  );
}
