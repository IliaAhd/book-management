import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import Spinner from "../components/Spinner";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../utils/validators";

interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
}

export default function Register() {
  const navigate = useNavigate();
  const {
    register: registerUser,
    isAuthenticated,
    error,
    clearError,
    loading,
  } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    resolver: zodResolver(registerSchema),
  });

  useEffect(() => {
    clearError();
  }, [clearError]);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const onSubmit = async (data: RegisterFormValues) => {
    setSubmitError(null);

    try {
      await registerUser(data.name, data.email, data.password);
      navigate("/", { replace: true });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "ثبت نام ناموفق بود");
    }
  };

  return (
    <div className="auth">
      <h1>ثبت نام</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className={`auth-field ${errors.name && "invalid"}`}>
          <label htmlFor="name">نام</label>
          <input
            id="name"
            type="text"
            {...register("name")}
            disabled={loading || isSubmitting}
            placeholder="نام کامل را وارد کنید"
          />
          <div className="err">{errors.name?.message}</div>
        </div>

        <div className={`auth-field ${errors.email && "invalid"}`}>
          <label htmlFor="email">ایمیل</label>
          <input
            id="email"
            type="email"
            {...register("email")}
            disabled={loading || isSubmitting}
            placeholder="example@email.com"
          />
          <div className="err">{errors.email?.message}</div>
        </div>

        <div className={`auth-field ${errors.password && "invalid"}`}>
          <label htmlFor="password">رمز عبور</label>
          <input
            id="password"
            type="password"
            {...register("password")}
            disabled={loading || isSubmitting}
            placeholder="رمز عبور را وارد کنید"
          />
          <div className="err">{errors.password?.message}</div>
          {(error || submitError) && (
            <div className="err">{error ?? submitError}</div>
          )}
        </div>

        <button
          className="btn btn-primary"
          type="submit"
          disabled={loading || isSubmitting}
        >
          {(loading || isSubmitting) && <Spinner />}
          ثبت نام
        </button>

        <div>
          <Link to="/login">قبلاً ثبت نام کرده‌اید؟ وارد شوید</Link>
        </div>

        <div>
          <Link to="/contact">تماس با ما</Link>
        </div>
      </form>
    </div>
  );
}
