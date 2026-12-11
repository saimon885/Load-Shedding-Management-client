/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Layers,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
  Zap,
} from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { AllZonesProps } from "@/types/dashboard/infrastructure";
import { AddNewZone } from "@/components/dashboard/zone/AddNewZone";
import Can from "@/components/auth/RoleCan";
import LoadingTable from "./LoadingTable";

const getStatusBadge = (status?: string | null) => {
  const normalized = (status || "ACTIVE").toUpperCase();

  if (normalized === "ACTIVE") {
    return (
      <Badge
        variant="outline"
        className="gap-1.5 border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium text-[11px]"
      >
        <span className="size-1.5 rounded-full bg-emerald-500" />
        Active
      </Badge>
    );
  }

  if (normalized === "MAINTENANCE") {
    return (
      <Badge
        variant="outline"
        className="gap-1.5 border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400 font-medium text-[11px]"
      >
        <span className="size-1.5 rounded-full bg-amber-500" />
        Maintenance
      </Badge>
    );
  }

  return (
    <Badge
      variant="outline"
      className="gap-1.5 border-slate-500/30 bg-slate-500/10 text-slate-500 font-medium text-[11px]"
    >
      <span className="size-1.5 rounded-full bg-slate-400" />
      {status || "Inactive"}
    </Badge>
  );
};

const AllZones = ({ zones, isloading }: AllZonesProps) => {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "ACTIVE" | "INACTIVE"
  >("ALL");

  const stats = useMemo(() => {
    if (!zones) return { total: 0, active: 0, substations: 0 };
    return {
      total: zones.length,
      active: zones.filter(
        (z) => (z.status || "ACTIVE").toUpperCase() === "ACTIVE",
      ).length,
      substations: zones.reduce(
        (acc, curr) => acc + (curr.substation?.length ?? 0),
        0,
      ),
    };
  }, [zones]);

  const filteredZones = useMemo(() => {
    if (!zones) return [];
    return zones.filter((zone) => {
      const query = search.toLowerCase().trim();
      const matchesSearch =
        !query ||
        zone.name?.toLowerCase().includes(query) ||
        zone.code?.toLowerCase().includes(query) ||
        zone.description?.toLowerCase().includes(query);

      const zoneStatus = (zone.status || "ACTIVE").toUpperCase();
      const matchesStatus =
        statusFilter === "ALL" ||
        (statusFilter === "ACTIVE" && zoneStatus === "ACTIVE") ||
        (statusFilter === "INACTIVE" && zoneStatus !== "ACTIVE");

      return matchesSearch && matchesStatus;
    });
  }, [zones, search, statusFilter]);

  if (isloading || !zones) {
    return <LoadingTable />;
  }

  const handleGetSubstation = (zoneId: string) => {
    const params = new URLSearchParams({ zoneId });
    router.push(`/dashboard/infrastructure/substation?${params.toString()}`);
  };

  return (
    <div className="w-full space-y-4">
      {/* Infrastructure Telemetry Stats Strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-card/60 p-3.5 shadow-2xs backdrop-blur">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Layers className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Total Zones
            </p>
            <p className="font-mono text-xl font-bold tracking-tight text-foreground">
              {stats.total}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-card/60 p-3.5 shadow-2xs backdrop-blur">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-500">
            <CheckCircle2 className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Operational
            </p>
            <p className="font-mono text-xl font-bold tracking-tight text-foreground">
              {stats.active}
            </p>
          </div>
        </div>

        <div className="col-span-2 flex items-center gap-3 rounded-xl border border-border/70 bg-card/60 p-3.5 shadow-2xs backdrop-blur sm:col-span-1">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500">
            <Building2 className="size-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Total Substations
            </p>
            <p className="font-mono text-xl font-bold tracking-tight text-foreground">
              {stats.substations}
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter Control Bar */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by zone name, code, or description..."
            className="h-9 pl-9 pr-8 text-xs sm:text-sm bg-card border-border/80"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 self-end sm:self-auto">
          {(["ALL", "ACTIVE", "INACTIVE"] as const).map((filter) => (
            <Button
              key={filter}
              variant={statusFilter === filter ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setStatusFilter(filter)}
              className="h-8 text-xs font-medium capitalize"
            >
              {filter.toLowerCase()}
            </Button>
          ))}
        </div>
      </div>

      {/* Mobile & Tablet Card Layout */}
      <div className="grid gap-3 sm:grid-cols-2 lg:hidden">
        {filteredZones.length > 0 ? (
          filteredZones.map((zone) => (
            <div
              key={zone.id}
              className="group flex flex-col justify-between rounded-xl border border-border/80 bg-card p-4 shadow-2xs transition-all hover:border-primary/40 hover:shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground/80 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      <MapPin className="size-4.5" />
                    </div>
                    <div className="min-w-0">
                      <p
                        className="font-semibold text-sm text-foreground truncate"
                        title={zone.name}
                      >
                        {zone.name}
                      </p>
                      <span className="inline-block mt-0.5 font-mono text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded border border-border/50">
                        {zone.code}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0">{getStatusBadge(zone.status)}</div>
                </div>

                <p className="text-xs text-muted-foreground line-clamp-2 min-h-[32px]">
                  {zone.description || "No specific geographical notes logged."}
                </p>

                <div className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/30 px-3 py-2 text-xs">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Building2 className="size-3.5 text-primary" />
                    <span>Substations Mapped</span>
                  </div>
                  <span className="font-mono font-semibold text-foreground">
                    {zone.substation?.length ?? 0}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/60 pt-3">
                <Button
                  onClick={() => handleGetSubstation(zone.id)}
                  variant="outline"
                  size="sm"
                  className="h-8 flex-1 gap-1.5 text-xs border-border/80 hover:bg-primary/5 hover:text-primary"
                >
                  <span>Explore Grid</span>
                  <ArrowUpRight className="size-3.5" />
                </Button>

                <Can permission="zone:update">
                  <AddNewZone
                    mode="update"
                    initialData={{
                      zoneId: zone.id,
                      name: zone.name,
                      code: zone.code,
                      description: zone.description || "",
                    }}
                  />
                </Can>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center rounded-xl border border-dashed border-border/80 bg-card/40 p-10 text-center">
            <Layers className="size-8 text-muted-foreground/60 mb-2" />
            <p className="text-sm font-medium text-foreground">
              No distribution zones found
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Try adjusting your search query or status filter.
            </p>
          </div>
        )}
      </div>

      {/* Desktop Enterprise Table Layout */}
      <div className="hidden lg:block w-full overflow-hidden rounded-xl border border-border/80 bg-card shadow-2xs">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40 border-b border-border/70 text-xs">
              <TableHead className="font-semibold text-foreground/80 py-3.5 pl-5">
                Zone Name
              </TableHead>
              <TableHead className="font-semibold text-foreground/80">
                Code
              </TableHead>
              <TableHead className="font-semibold text-foreground/80">
                Operational Status
              </TableHead>
              <TableHead className="font-semibold text-foreground/80">
                Substations
              </TableHead>
              <TableHead className="font-semibold text-foreground/80">
                Coverage Details
              </TableHead>
              <TableHead className="text-right font-semibold text-foreground/80 pr-5">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody className="text-xs sm:text-sm">
            {filteredZones.length > 0 ? (
              filteredZones.map((zone) => (
                <TableRow
                  key={zone.id}
                  className="group transition-colors hover:bg-muted/30 border-b border-border/50"
                >
                  <TableCell className="py-3.5 pl-5">
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:scale-105 transition-transform">
                        <MapPin className="size-4" />
                      </div>
                      <div className="min-w-0">
                        <p
                          className="font-semibold text-foreground truncate max-w-[200px]"
                          title={zone.name}
                        >
                          {zone.name}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell>
                    <span className="font-mono text-xs font-medium text-foreground/90 bg-muted px-2 py-0.5 rounded border border-border/60">
                      {zone.code}
                    </span>
                  </TableCell>

                  <TableCell>{getStatusBadge(zone.status)}</TableCell>

                  <TableCell>
                    <button
                      onClick={() => handleGetSubstation(zone.id)}
                      className="group/sub inline-flex items-center gap-1.5 rounded-md border border-border/60 bg-muted/40 px-2.5 py-1 text-xs font-medium hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                      title="Click to view substations"
                    >
                      <Building2 className="size-3 text-primary" />
                      <span className="font-mono font-semibold text-foreground">
                        {zone.substation?.length ?? 0}
                      </span>
                      <ArrowUpRight className="size-3 text-muted-foreground group-hover/sub:text-primary transition-colors" />
                    </button>
                  </TableCell>

                  <TableCell>
                    <p
                      className="max-w-[280px] truncate text-xs text-muted-foreground"
                      title={zone.description || ""}
                    >
                      {zone.description || "—"}
                    </p>
                  </TableCell>

                  <TableCell className="text-right pr-5">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        onClick={() => handleGetSubstation(zone.id)}
                        variant="ghost"
                        size="sm"
                        className="h-8 gap-1 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <span>Substations</span>
                        <ArrowUpRight className="size-3" />
                      </Button>

                      <Can permission="zone:update">
                        <AddNewZone
                          mode="update"
                          initialData={{
                            zoneId: zone.id,
                            name: zone.name,
                            code: zone.code,
                            description: zone.description || "",
                          }}
                        />
                      </Can>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-36 text-center text-muted-foreground"
                >
                  <div className="flex flex-col items-center justify-center gap-1.5">
                    <Layers className="size-7 text-muted-foreground/50" />
                    <p className="text-sm font-medium text-foreground">
                      No zones match your criteria
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Try clearing the search query or status filter.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default AllZones;
