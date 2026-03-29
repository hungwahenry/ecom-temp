import { SettingsNav } from "@/features/settings/components/settings-nav";

type Props = { children: React.ReactNode };

export default function SettingsLayout({ children }: Props) {
  return (
    <div className="flex gap-8">
      <SettingsNav />
      <div className="min-w-0 max-w-2xl flex-1">{children}</div>
    </div>
  );
}
