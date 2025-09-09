"use client";

import { useForm } from "react-hook-form";
import { useAuth } from "../../hooks/useAuth";
import { LoginPageUI } from "@/components/Login/LoginPageUI";
import { useTranslation } from "react-i18next";

type FormValues = {
  username: string;
  password: string;
  remember: boolean;
};

interface LoginPageProps {
  rememberMe?: boolean;
}

export const LoginPage = ({ rememberMe = false }: LoginPageProps) => {
  const { t, i18n } = useTranslation();
  const { login, isLoading } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<FormValues>({
    defaultValues: { remember: rememberMe },
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      document.cookie = data.remember
        ? "remember_me=true; path=/; max-age=2592000"
        : "remember_me=; path=/; max-age=0";

      const lang = (i18n.resolvedLanguage || i18n.language || "es") as "es" | "en";

      await login({
        lang,
        player_id: "test",
        username: data.username,
        password: data.password,
        remember: data.remember,
      });
    } 
    catch (err: any) {
      setError("root", {
        message: err?.message || t("common:unknown_error"),
      });
    }
  });

  return (
    <LoginPageUI
      onSubmit={onSubmit}
      isLoading={isLoading}
      register={register}
      errors={errors}
    />
  );
};