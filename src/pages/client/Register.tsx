import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { type RegisterInput } from "../../types/auth";
import { useRegister } from "../../hooks/useRegister";
import GoogleAuthButton from "../../components/GoogleAuthButton";
import { registerSchema } from "../../validations/registerSchema";
import FormInput from "../../components/FormInput";
import { useTranslation } from "react-i18next";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    mode: "onBlur",
    resolver: zodResolver(registerSchema),
  });

  const { mutate, isPending } = useRegister();

  const SubmitForm = (data: RegisterInput) => {
    mutate(data);
  };

  const { t } = useTranslation();
  return (
    <div className="min-h-screen flex items-center justify-center px-4 my-3 ">
      <div className="w-full max-w-md shadow-2xl rounded-3xl p-8 bg-black border border-gray-100">
        <h2 className="text-3xl font-bold text-center mb-6 text-[#D6A615]">
          {t("register.title")}
        </h2>
        <p className="text-center text-gray-300 mb-6 text-sm">
          {t("register.subTitle")}
        </p>
        <form
          onSubmit={handleSubmit(SubmitForm)}
          className="flex flex-col gap-4"
        >
          <FormInput
            label={t("register.username")}
            placeholder={t("register.placeholderUsername")}
            registration={register("username")}
            error={errors.username}
          />

          <FormInput
            label={t("register.email")}
            type="email"
            placeholder={t("register.placeholderEmail")}
            registration={register("email")}
            error={errors.email}
          />

          <FormInput
            label={t("register.password")}
            type="password"
            placeholder={t("register.placeholderPassword")}
            registration={register("password")}
            error={errors.password}
          />

          <FormInput
            label={t("register.confirmPassword")}
            type="password"
            placeholder={t("register.placeholderConfirmPassword")}
            registration={register("confirmPassword")}
            error={errors.confirmPassword}
          />

          <button
            type="submit"
            className="w-full bg-[#D6A615] text-white font-semibold py-2 px-4 rounded-lg hover:bg-[#c19814] transition disabled:opacity-60 cursor-pointer"
            disabled={isPending}
          >
            {isPending ? t("register.Submitting") : t("register.submitButton")}
          </button>
        </form>

        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="mx-2 text-sm text-gray-500">
            {t("register.orSingINWith")}
          </span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        <div className="flex justify-center">
          <GoogleAuthButton />
        </div>

        <p className="text-sm text-center text-gray-500 mt-6">
          {t("register.alreadyHaveAccount")}{" "}
          <a
            href="/login"
            className="text-[#D6A615] font-medium hover:underline"
          >
            {t("register.Login")}
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
