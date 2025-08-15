import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormInput from "../../components/FormInput";
import { loginSchema } from "../../validations/loginSchema";
import { useLogin } from "../../hooks/useLogin";
import GoogleAuthButton from "../../components/GoogleAuthButton";
import type { LoginInput } from "../../types/auth";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const { mutate, isPending } = useLogin();

  const onSubmit = (data: LoginInput) => mutate(data);
  const {t} =useTranslation()
  return (
    <div className=" flex items-center justify-center px-4 my-5">
      <div className="w-full max-w-md shadow-2xl rounded-3xl p-8 bg-black border border-gray-100">
        <h2 className="text-3xl font-bold text-center mb-6 text-[#D6A615]">
          {t("login.title")}
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <FormInput
            label={t("login.email")}
            type="email"
            placeholder="you@example.com"
            registration={register("email")}
            error={errors.email}
          />
          <FormInput
            label={t("login.password")}
            type="password"
            placeholder={t("login.placeholderPassword")}
            registration={register("password")}
            error={errors.password}
          />
          <button
            className="w-full bg-[#D6A615] text-white font-semibold py-2 rounded-lg hover:bg-[#c19814] disabled:opacity-60 cursor-pointer"
            disabled={isPending}
          >
            {isPending ? t("login.loadingLogin") : t("login.loginButton")}
          </button>
        </form>

        <div className="flex justify-between text-sm mt-4">
          <Link to="/forgot-password" className="text-gray-600 hover:underline">
            {t("login.forgetPassword")}
          </Link>
          <Link to="/register" className="text-[#D6A615] hover:underline">
            {t("login.createAcount")}
          </Link>
        </div>

        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-gray-300" />
          <span className="mx-2 text-sm text-gray-500">
            {t("login.orContinueWith")}
          </span>
          <div className="flex-grow h-px bg-gray-300" />
        </div>

        <div className="flex justify-center">
          <GoogleAuthButton />
        </div>
      </div>
    </div>
  );
};
export default Login;
