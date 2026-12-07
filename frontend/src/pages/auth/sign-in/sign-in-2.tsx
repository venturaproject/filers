import { Check, FileCheck2, Files, ShieldCheck, Zap } from "lucide-react";

import { APP_NAME } from "@/config/env";
import { DocumentTitle } from "@/components/document-title";
import { UserAuthForm } from "./components/user-auth-form";
import { useI18n } from "@/i18n/context";

const highlights = [
  { icon: Files, label: "login_feature_processing" },
  { icon: FileCheck2, label: "login_feature_validation" },
  { icon: Zap, label: "login_feature_ocr" },
];

export default function SignIn2({ status }: { status?: string; canResetPassword?: boolean }) {
  const { t } = useI18n();

  return (
    <>
      <DocumentTitle title={t("login")} />
      <main className="grid min-h-svh bg-background lg:grid-cols-2">
        <section className="relative hidden min-h-svh flex-col overflow-hidden bg-[#07111b] px-12 py-10 text-white lg:flex xl:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-36 -top-40 size-[34rem] rounded-full bg-sky-500/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-48 -left-40 size-[34rem] rounded-full bg-blue-600/10 blur-3xl"
          />

          <div className="relative z-10 inline-flex w-fit items-center gap-3">
            <img src="/filers-mark.svg" alt="" className="size-11" />
            <span className="text-2xl font-semibold tracking-tight">filers</span>
          </div>

          <div className="relative z-10 my-auto max-w-xl py-16">
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[0.24em] text-sky-300 uppercase">
              <span className="h-px w-8 bg-sky-400" />
              {t("login_brand_eyebrow")}
            </p>
            <h1 className="text-4xl leading-tight font-semibold tracking-tight xl:text-5xl">
              {t("login_hero_title_first")}
              <br />
              <span className="text-sky-400">{t("login_hero_title_second")}</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-400">
              {t("login_hero_description")}
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {highlights.map(({ icon: Icon, label }) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <Icon className="size-5 text-sky-400" strokeWidth={1.7} />
                  <p className="mt-3 text-sm leading-5 font-medium text-slate-200">{t(label)}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-2 text-sm text-slate-400">
              <Check className="size-4 text-emerald-400" />
              {t("login_team_security")}
            </div>
          </div>

          <p className="relative z-10 text-xs text-slate-500">
            {APP_NAME} © {new Date().getFullYear()}
          </p>
        </section>

        <section className="flex min-h-svh flex-col justify-center px-6 py-10 sm:px-10 lg:px-14 xl:px-20">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-10 inline-flex items-center gap-2 lg:hidden">
              <img src="/filers-mark.svg" alt="" className="size-9" />
              <span className="text-xl font-semibold tracking-tight">filers</span>
            </div>

            <div className="mb-8">
              <div className="mb-3 inline-flex size-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <ShieldCheck className="size-5" />
              </div>
              <p className="mb-2 text-sm font-medium text-sky-600 dark:text-sky-400">
                {t("login_admin_area")}
              </p>
              <h2 className="text-3xl font-semibold tracking-tight">{t("login")}</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {t("login_form_description")}
              </p>
            </div>

            <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
              <UserAuthForm canResetPassword={false} status={status} />
            </div>
            <p className="mt-6 text-center text-xs text-muted-foreground">
              {t("login_secure_note")}
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
