import { LeadCaptureForm } from "@/components/forms/LeadCaptureForm";
import { Card } from "@/components/ui/Card";
import { getSettings } from "@/lib/site-data";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata = { title: "تماس با ما" };

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <div className="container-site py-10">
      <h1 className="text-3xl font-bold text-primary">تماس با آملک</h1>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <Card className="space-y-4 p-6">
          <ContactRow icon={Phone} label="تلفن" value={settings?.phone ?? ""} href={`tel:${settings?.phone}`} />
          <ContactRow icon={Phone} label="موبایل" value={settings?.mobile ?? ""} href={`tel:${settings?.mobile}`} />
          <ContactRow icon={Mail} label="ایمیل" value={settings?.email ?? ""} href={`mailto:${settings?.email}`} />
          <ContactRow icon={MapPin} label="آدرس" value={settings?.address ?? ""} />
          <p className="text-sm text-muted">{settings?.workingHours}</p>
        </Card>
        <Card className="p-6">
          <h2 className="font-semibold">فرم پیام</h2>
          <div className="mt-4">
            <LeadCaptureForm type="CALLBACK" />
          </div>
        </Card>
      </div>
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <span className="flex items-start gap-3">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
      <span>
        <span className="block text-xs text-muted">{label}</span>
        <span className="font-medium" dir={label === "ایمیل" || label === "موبایل" ? "ltr" : undefined}>
          {value}
        </span>
      </span>
    </span>
  );
  return href ? (
    <a href={href} className="block hover:text-primary">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}

