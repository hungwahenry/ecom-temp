import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getCustomerById } from "@/features/customers/service";
import { getSettings } from "@/features/settings/service";
import { formatDateInTimezone } from "@/lib/format";

const orderStatusVariant: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  pending:    "secondary",
  confirmed:  "secondary",
  processing: "default",
  shipped:    "default",
  delivered:  "outline",
  cancelled:  "destructive",
  refunded:   "destructive",
};

export default async function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [result, tzResult] = await Promise.all([
    getCustomerById(id),
    getSettings(["store_timezone"]),
  ]);

  if (!result.success) notFound();

  const c  = result.data;
  const tz = tzResult.success ? (tzResult.data.store_timezone ?? "UTC") : "UTC";
  const displayName = [c.first_name, c.last_name].filter(Boolean).join(" ") || c.email;

  return (
    <div className="flex flex-col gap-6">
      {/* Back + header */}
      <div className="flex flex-col gap-1">
        <Link
          href="/backstage/customers"
          className="text-muted-foreground hover:text-foreground flex items-center gap-1.5 text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Customers
        </Link>
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-semibold">{displayName}</h1>
          <Badge variant={c.role === "admin" ? "default" : "secondary"}>{c.role}</Badge>
        </div>
        <p className="text-muted-foreground text-sm">{c.email}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-1">
            <CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wider">
              Total Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{c.orders.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1">
            <CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wider">
              Total Spent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">${c.total_spent.toFixed(2)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-1">
            <CardTitle className="text-muted-foreground text-xs font-medium uppercase tracking-wider">
              Member Since
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {formatDateInTimezone(c.created_at, tz)}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Profile</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">First name</span>
              <span>{c.first_name ?? "—"}</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Last name</span>
              <span>{c.last_name ?? "—"}</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Email</span>
              <span>{c.email}</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Phone</span>
              <span>{c.phone ?? "—"}</span>
            </div>
          </CardContent>
        </Card>

        {/* Addresses */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium">
              Addresses <span className="text-muted-foreground font-normal">({c.addresses.length})</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {c.addresses.length === 0 ? (
              <p className="text-muted-foreground text-sm">No addresses saved.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {c.addresses.map((addr, i) => (
                  <div key={addr.id}>
                    {i > 0 && <Separator className="mb-3" />}
                    <div className="flex flex-col gap-0.5 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {addr.first_name} {addr.last_name}
                        </span>
                        {addr.label && (
                          <Badge variant="outline" className="text-xs">{addr.label}</Badge>
                        )}
                        {addr.is_default && (
                          <Badge variant="secondary" className="text-xs">Default</Badge>
                        )}
                      </div>
                      <span className="text-muted-foreground">{addr.address1}</span>
                      {addr.address2 && <span className="text-muted-foreground">{addr.address2}</span>}
                      <span className="text-muted-foreground">
                        {[addr.city, addr.state, addr.postal_code].filter(Boolean).join(", ")} · {addr.country}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Orders */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium">
            Orders <span className="text-muted-foreground font-normal">({c.orders.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {c.orders.length === 0 ? (
            <p className="text-muted-foreground text-sm">No orders yet.</p>
          ) : (
            <div className="flex flex-col">
              {c.orders.map((order, i) => (
                <div key={order.id}>
                  {i > 0 && <Separator />}
                  <div className="flex items-center justify-between py-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono text-sm font-medium">{order.order_number}</span>
                      <span className="text-muted-foreground text-xs">
                        {formatDateInTimezone(order.created_at, tz)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={orderStatusVariant[order.status] ?? "secondary"}>
                        {order.status}
                      </Badge>
                      <span className="text-sm font-medium">${Number(order.total).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
