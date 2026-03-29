import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { CustomerRow } from "../types";

type Props = { customers: CustomerRow[] };

function initials(row: CustomerRow) {
  const f = row.first_name?.[0] ?? "";
  const l = row.last_name?.[0] ?? "";
  return (f + l).toUpperCase() || row.email[0].toUpperCase();
}

function displayName(row: CustomerRow) {
  if (row.first_name || row.last_name) {
    return [row.first_name, row.last_name].filter(Boolean).join(" ");
  }
  return "—";
}

export function CustomersTable({ customers }: Props) {
  if (customers.length === 0) {
    return (
      <div className="text-muted-foreground flex h-48 items-center justify-center rounded-lg border border-dashed text-sm">
        No customers yet.
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10" />
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead className="w-32">Phone</TableHead>
            <TableHead className="w-20">Role</TableHead>
            <TableHead className="w-20 text-right">Orders</TableHead>
            <TableHead className="w-36 text-right">Joined</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {customers.map((customer) => (
            <TableRow key={customer.id} className="cursor-pointer hover:bg-muted/50">
              <TableCell>
                <Link href={`/backstage/customers/${customer.id}`} className="flex items-center justify-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold">
                    {initials(customer)}
                  </div>
                </Link>
              </TableCell>
              <TableCell>
                <Link href={`/backstage/customers/${customer.id}`} className="block">
                  <span className="font-medium">{displayName(customer)}</span>
                </Link>
              </TableCell>
              <TableCell>
                <Link href={`/backstage/customers/${customer.id}`} className="block text-sm text-muted-foreground">
                  {customer.email}
                </Link>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {customer.phone ?? "—"}
              </TableCell>
              <TableCell>
                <Badge variant={customer.role === "admin" ? "default" : "secondary"}>
                  {customer.role}
                </Badge>
              </TableCell>
              <TableCell className="text-right text-sm">{customer.order_count}</TableCell>
              <TableCell className="text-right text-sm text-muted-foreground">
                {new Date(customer.created_at).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
