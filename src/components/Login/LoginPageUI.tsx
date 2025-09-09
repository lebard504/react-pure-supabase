import { Button, Label, TextInput, Checkbox, Spinner } from "flowbite-react";
import { useState } from "react";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import { HiEye, HiEyeOff } from "react-icons/hi";
import { LanguageSelect } from "@/components/LanguageSelect";
import { useTranslation } from "react-i18next";

type FormValues = { username: string; password: string; remember: boolean };

interface LoginPageUIProps {
  onSubmit: () => void;
  isLoading: boolean;
  register: UseFormRegister<FormValues>;
  errors: FieldErrors<FormValues>;
}

export const LoginPageUI = ({ onSubmit, isLoading, register, errors }: LoginPageUIProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useTranslation("common");

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-softSilver dark:bg-gray-950">
      <div className="flex w-full max-w-3xl overflow-hidden rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-2xl flex-col md:flex-row">
        {/* Panel izquierdo */}
        <div className="w-full md:w-2/5 bg-mintGreen dark:bg-deepNavy flex flex-col justify-center items-start p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl text-charcoal dark:text-softSilver font-bold mb-2 md:mb-4">
            FINLY
          </h1>
          <p className="text-sm md:text-base text-charcoal dark:text-gray-300">
            {t("tagline")}
          </p>
        </div>

        {/* Panel derecho */}
        <div className="w-full md:w-3/5 flex flex-col justify-center items-center px-6 md:px-10 py-8">
          <div className="w-full max-w-sm">
            <img
              src="/img/FINLY.png"
              alt="Logo"
              className="w-16 md:w-20 mb-4 object-contain mx-auto"
            />
            <h2 className="text-xl md:text-2xl font-semibold text-charcoal dark:text-softSilver mb-4 text-center">
              {t("login")}
            </h2>

            {errors.root && (
              <div className="w-full mb-3 rounded-lg border border-red-200/60 dark:border-red-800/60 bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-200 px-3 py-2 text-sm">
                {errors.root.message}
              </div>
            )}

            <form onSubmit={onSubmit} noValidate className="w-full space-y-3">
              <div className="space-y-1">
                <Label htmlFor="username" className="text-steelGray dark:text-gray-300 text-sm">
                  {t("user")}
                </Label>
                <TextInput
                  id="username"
                  sizing="sm"
                  {...register("username", { required: t("required") })}
                  placeholder={t("user_placeholder", { defaultValue: t("user") })}
                  color={errors.username ? "failure" : undefined}
                  aria-invalid={!!errors.username}
                  aria-describedby="username-error"
                  helperText={
                    errors.username ? (
                      <span id="username-error" className="text-xs">
                        {errors.username.message?.toString()}
                      </span>
                    ) : undefined
                  }
                />
              </div>

              <div className="space-y-1 relative">
                <Label htmlFor="password" className="text-steelGray dark:text-gray-300 text-sm">
                  {t("password")}
                </Label>
                <TextInput
                  id="password"
                  type={showPassword ? "text" : "password"}
                  sizing="sm"
                  {...register("password", { required: t("required") })}
                  placeholder={t("password_placeholder", { defaultValue: t("password") })}
                  addon={
                    <button type="button" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? (
                        <HiEyeOff className="h-5 w-5 text-gray-500" />
                      ) : (
                        <HiEye className="h-5 w-5 text-gray-500" />
                      )}
                    </button>
                  }
                  color={errors.password ? "failure" : undefined}
                  aria-invalid={!!errors.password}
                  aria-describedby="password-error"
                  helperText={
                    errors.password ? (
                      <span id="password-error" className="text-xs">
                        {errors.password.message?.toString()}
                      </span>
                    ) : undefined
                  }
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Checkbox id="remember" {...register("remember")} />
                <Label htmlFor="remember" className="text-charcoal dark:text-softSilver text-sm">
                  {t("remember")}
                </Label>
              </div>

              <div className="mt-4">
                <Label className="text-steelGray dark:text-gray-300 text-sm">
                  {t("language")}
                </Label>
                <LanguageSelect className="mt-1 w-full" />
              </div>

              <Button
                type="submit"
                className="h-10 w-full mt-4 bg-deepNavy hover:bg-steelGray text-softSilver dark:bg-deepNavy dark:hover:bg-gray-700"
                disabled={isLoading}
              >
                {isLoading ? <Spinner size="sm" className="mr-2" /> : t("enter")}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};