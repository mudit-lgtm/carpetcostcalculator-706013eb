import { SeoPageShell } from "@/components/SeoPageShell";
import { RouteMeta } from "@/lib/routes";
import { POLICY_HTML } from "@/lib/policy-content";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";

const Wrap = ({ route, children }: { route: RouteMeta; children?: React.ReactNode }) => (
  <SeoPageShell route={route}>
    <h1 className="text-3xl md:text-4xl font-bold">{route.h1}</h1>
    {route.h2 && <h2 className="mt-3 text-lg md:text-xl font-semibold text-muted-foreground">{route.h2}</h2>}
    {route.intro && <p className="mt-4 text-foreground/90 leading-relaxed">{route.intro}</p>}
    <div
      className="prose prose-lg max-w-none mt-6 space-y-4 text-foreground/90 leading-relaxed"
      dangerouslySetInnerHTML={{ __html: POLICY_HTML[route.path] ?? "" }}
    />
    {children}
  </SeoPageShell>
);

export const AboutPage = ({ route }: { route: RouteMeta }) => <Wrap route={route} />;

export const ContactPage = ({ route }: { route: RouteMeta }) => (
  <Wrap route={route}>
    <ContactForm />
  </Wrap>
);

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  subject: z.string().trim().min(3, "Subject too short").max(150),
  message: z.string().trim().min(10, "Message too short").max(2000),
});
type ContactValues = z.infer<typeof contactSchema>;

const ContactForm = () => {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });
  const onSubmit = (v: ContactValues) => {
    const body = `From: ${v.name} <${v.email}>\n\n${v.message}`;
    window.location.href = `mailto:hello@carpetcostcalculator.com?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
    toast({ title: "Opening your email client…", description: "If nothing opens, email hello@carpetcostcalculator.com directly." });
    setSent(true);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="not-prose mt-6 space-y-4 rounded-xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-display text-lg font-bold">Send us a message</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="c-name">Name</Label>
          <Input id="c-name" maxLength={100} {...register("name")} />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>
        <div className="space-y-1">
          <Label htmlFor="c-email">Email</Label>
          <Input id="c-email" type="email" maxLength={255} {...register("email")} />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>
      </div>
      <div className="space-y-1">
        <Label htmlFor="c-subject">Subject</Label>
        <Input id="c-subject" maxLength={150} {...register("subject")} />
        {errors.subject && <p className="text-xs text-destructive">{errors.subject.message}</p>}
      </div>
      <div className="space-y-1">
        <Label htmlFor="c-message">Message</Label>
        <Textarea id="c-message" rows={5} maxLength={2000} {...register("message")} />
        {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
        {sent ? "Send another" : "Send message"}
      </Button>
      <p className="text-xs text-muted-foreground">Submitting opens your default email app with the message pre-filled. We do not store submissions on our servers.</p>
    </form>
  );
};

export const PrivacyPage = ({ route }: { route: RouteMeta }) => <Wrap route={route} />;

export const TermsPage = ({ route }: { route: RouteMeta }) => <Wrap route={route} />;

export const EditorialPage = ({ route }: { route: RouteMeta }) => <Wrap route={route} />;

export const MethodologyPage = ({ route }: { route: RouteMeta }) => <Wrap route={route} />;
