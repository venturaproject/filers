import { HTMLAttributes } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/password-input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import InputError from "@/components/InputError";
import { getAuthAdapter } from "@/lib/auth-adapter";
import { useAuthStore } from "@/lib/auth";
import { useI18n } from "@/i18n/context";

type FormData = {
  login: string;
  password: string;
  remember: boolean;
};

type UserAuthFormProps = HTMLAttributes<HTMLDivElement> & {
  status?: string;
  canResetPassword?: boolean;
};

export function UserAuthForm({
  className,
  status,
  canResetPassword = true,
  ...props
}: UserAuthFormProps) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const schema = z.object({
    login: z.string().min(1, t("login_username_required")),
    password: z.string().min(1, t("login_password_required")),
    remember: z.boolean(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    watch,
    setValue,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { login: "", password: "", remember: false },
  });

  const onSubmit = async (data: FormData) => {
    try {
      const session = await getAuthAdapter().login(data);
      setAuth(session.user, session.permissions, session.roles);
      navigate("/admin");
    } catch (err) {
      const message =
        (err as { response?: { data?: { message?: string } } }).response?.data?.message ??
        t("login_invalid_credentials");
      setError("login", { message });
    }
  };

  return (
    <div className={cn("grid gap-6", className)} {...props}>
      {status && <div className="text-sm font-medium text-green-600">{status}</div>}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-2">
          <div className="space-y-1">
            <Label htmlFor="login">{t("login_username_label")}</Label>
            <Input
              id="login"
              type="text"
              placeholder={t("login_username_placeholder")}
              autoComplete="username"
              {...register("login")}
            />
            <InputError message={errors.login?.message} className="mt-2" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">{t("password")}</Label>
              {canResetPassword && (
                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-muted-foreground hover:opacity-75"
                  tabIndex={1}
                >
                  {t("forgot_your_password")}
                </Link>
              )}
            </div>
            <PasswordInput
              id="password"
              placeholder="********"
              autoComplete="current-password"
              {...register("password")}
            />
            <InputError message={errors.password?.message} className="mt-2" />
          </div>

          <div className="flex flex-row items-center space-x-2 space-y-0 mt-2">
            <Checkbox
              id="remember"
              checked={watch("remember")}
              onCheckedChange={(checked) => setValue("remember", !!checked)}
            />
            <label htmlFor="remember" className="text-sm font-normal text-muted-foreground">
              {t("login_remember_me")}
            </label>
          </div>

          <Button className="mt-4" disabled={isSubmitting}>
            {isSubmitting ? t("login_submitting") : t("login_submit")}
          </Button>
        </div>
      </form>
    </div>
  );
}
