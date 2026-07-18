import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import Spinner from "../components/Spinner";
import { loginSchema } from "../utils/validators";
import { zodResolver } from "@hookform/resolvers/zod";

interface LoginFormValues {
  email: string;
  password: string;
}

export default function Login() {
  const navigate = useNavigate();
  const { login, isAuthenticated, error, clearError, loading } = useAuth();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  useEffect(() => {
    clearError();
  }, [clearError]);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const onSubmit = async (data: LoginFormValues) => {
    setSubmitError(null);

    try {
      await login(data.email, data.password);
      navigate("/", { replace: true });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Login failed");
    }
  };

  return (
    <div className="auth">
      <h1>ورود به حساب کاربری</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="auth-field">
          <label htmlFor="email">ایمیل</label>
          <input
            id="email"
            type="email"
            {...registerField("email", {
              required: "ایمیل الزامی است",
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
            disabled={loading || isSubmitting}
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
          ورود
        </button>

        <div>
          <Link to="/register">حساب کاربری ندارید؟ ثبت نام کنید</Link>
        </div>
      </form>
    </div>
  );
}
