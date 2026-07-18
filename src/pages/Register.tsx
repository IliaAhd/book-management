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
    register: registerField,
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
      setSubmitError(
        err instanceof Error ? err.message : "Registration failed",
      );
    }
  };

  return (
    <div className="auth">
      <h1>ثبت نام</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="auth-field">
          <label htmlFor="name">نام</label>
          <input
            id="name"
            type="text"
            {...registerField("name", {
              required: "نام الزامی است",
              minLength: {
                value: 2,
                message: "نام باید حداقل 2 کاراکتر باشد",
              },
            })}
            disabled={loading || isSubmitting}
          />
          <div className="err">{errors.name?.message}</div>
        </div>

        <div className="auth-field">
          <label htmlFor="email">ایمیل</label>
          <input
            id="email"
            type="email"
            {...registerField("email", {
              required: "ایمیل الزامی است",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "ایمیل معتبر وارد کنید",
              },
            })}
            disabled={loading || isSubmitting}
          />
          <div className="err">{errors.email?.message}</div>
        </div>

        <div className="auth-field">
          <label htmlFor="password">رمز عبور</label>
          <input
            id="password"
            type="password"
            {...registerField("password", {
              required: "رمز عبور الزامی است",
              minLength: {
                value: 6,
                message: "رمز عبور باید حداقل 6 کاراکتر باشد",
              },
            })}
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
      </form>
    </div>
  );
}
