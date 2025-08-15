import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "../../components/FormInput";
import { forgotSchema } from "../../validations/forgotSchema";
import { useForgotPassword } from "../../hooks/useForgotPassword";
import type { ForgotInput } from "../../types/auth";
import { useTranslation } from "react-i18next";

const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotInput>({
    resolver: zodResolver(forgotSchema),
  });

  const { mutate, isPending } = useForgotPassword();

  const onSubmit = (data: ForgotInput) => mutate(data);
  const { t } = useTranslation();

  return (
    <div className="h-100 flex items-center justify-center px-4 my-5">
      <div className="w-full max-w-md shadow-xl rounded-2xl p-8 bg-black border border-gray-100">
        <h2 className="text-2xl font-bold text-center mb-4 text-[#D6A615]">
          {t("forgotPassword.title")}
        </h2>
        <p className="text-sm text-gray-600 mb-6 text-center">
          {t("forgotPassword.description")}
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormInput
            label={t("forgotPassword.email")}
            type="email"
            placeholder="you@example.com"
            registration={register("email")}
            error={errors.email}
          />
          <button
            className="w-full bg-[#D6A615] text-white font-semibold py-2 rounded-lg hover:bg-[#c19814] disabled:opacity-60 cursor-pointer"
            disabled={isPending}
          >
            {isPending
              ? t("forgotPassword.sending")
              : t("forgotPassword.sendLink")}
          </button>
        </form>
      </div>
    </div>
  );
};
export default ForgotPassword;
