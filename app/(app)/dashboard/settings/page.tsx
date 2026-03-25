import { updateSettings } from "@/actions/settings-actions";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function SettingsPage() {
  const sessionUser = await requireUser();
  const user = await db.user.findUniqueOrThrow({
    where: { id: sessionUser.id },
  });

  const aiMock = user.mockModeOverride || (!user.openAiApiKey && !process.env.OPENAI_API_KEY);
  const emailMock = user.mockModeOverride || (!user.resendApiKey && !process.env.RESEND_API_KEY);

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Workspace identity, sender profile, and provider credentials. Missing provider keys automatically fall back to mock mode." />
      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Workspace settings</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={updateSettings} className="grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="companyName">Company name</Label>
                  <Input id="companyName" name="companyName" defaultValue={user.companyName || ""} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="companyWebsite">Company website</Label>
                  <Input id="companyWebsite" name="companyWebsite" defaultValue={user.companyWebsite || ""} />
                </div>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="senderName">Sender name</Label>
                  <Input id="senderName" name="senderName" defaultValue={user.senderName || ""} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="senderEmail">Sender email</Label>
                  <Input id="senderEmail" name="senderEmail" type="email" defaultValue={user.senderEmail || ""} required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="openAiApiKey">OpenAI API key</Label>
                <Input id="openAiApiKey" name="openAiApiKey" type="password" defaultValue={user.openAiApiKey || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="resendApiKey">Resend API key</Label>
                <Input id="resendApiKey" name="resendApiKey" type="password" defaultValue={user.resendApiKey || ""} />
              </div>
              <label className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                <input type="checkbox" name="mockModeOverride" defaultChecked={user.mockModeOverride || false} />
                Force mock mode even when provider keys exist
              </label>
              <Button className="w-full sm:w-fit">Save settings</Button>
            </form>
          </CardContent>
        </Card>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Current runtime mode</CardTitle>
              <CardDescription>Provider fallback behavior is automatic and environment-aware.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-slate-600">
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="font-medium text-slate-950">AI generation</p>
                <p className="mt-2">{aiMock ? "Mock mode active" : "OpenAI active"}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="font-medium text-slate-950">Email sending</p>
                <p className="mt-2">{emailMock ? "Mock mode active" : "Resend active"}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
