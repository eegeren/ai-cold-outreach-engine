"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-3xl">Welcome back</CardTitle>
        <CardDescription>
          Sign in with the seeded demo account or your own credentials.
          <br />
          Demo: `founder@signalstack.ai` / `demo12345`
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="space-y-5"
          onSubmit={async (event) => {
            event.preventDefault();
            setLoading(true);
            setError(null);

            const form = new FormData(event.currentTarget);
            const result = await signIn("credentials", {
              email: form.get("email"),
              password: form.get("password"),
              redirect: false,
            });

            setLoading(false);

            if (result?.error) {
              setError("Invalid email or password");
              return;
            }

            router.push("/dashboard");
            router.refresh();
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" defaultValue="founder@signalstack.ai" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" defaultValue="demo12345" required />
          </div>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <Button className="w-full" size="lg" disabled={loading}>
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
        <p className="mt-6 text-sm text-slate-600">
          New here?{" "}
          <Link href="/register" className="font-medium text-slate-950">
            Create an account
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
