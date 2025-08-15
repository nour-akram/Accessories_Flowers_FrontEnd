import { useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "../../components/FormInput";
import { resetSchema, type ResetInput } from "../../validations/resetSchema";
import { useResetPassword } from "../../hooks/useResetPassword";
import { useTranslation } from "react-i18next";

const ResetPassword = () => {
  const { token = "" } = useParams<{ token: string }>();
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetInput>({
    resolver: zodResolver(resetSchema),
  });

  const { mutate, isPending } = useResetPassword(token);

  const onSubmit = (data: ResetInput) => mutate(data.password);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 my-3">
      <div className="w-full max-w-md shadow-xl rounded-2xl p-8 bg-black border border-gray-100">
        <h2 className="text-2xl font-bold text-center mb-4 text-[#D6A615]">
          {t("resetPassword.title")}
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormInput
            label={t("resetPassword.newPassword")}
            type="password"
            placeholder={t("resetPassword.placeholderPassword")}
            registration={register("password")}
            error={errors.password}
          />
          <FormInput
            label={t("resetPassword.confirmPassword")}
            type="password"
            placeholder={t("resetPassword.placeholderPassword")}
            registration={register("confirmPassword")}
            error={errors.confirmPassword}
          />
          <button
            className="w-full bg-[#D6A615] text-white font-semibold py-2 rounded-lg hover:bg-[#c19814] disabled:opacity-60 cursor-pointer"
            disabled={isPending}
          >
            {isPending ? t("resetPassword.saving") : t("resetPassword.submit")}
          </button>
        </form>
      </div>
    </div>
  );
};
export default ResetPassword;
