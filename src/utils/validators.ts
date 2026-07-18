import z from "zod";

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6, "رمز عبور باید حداقل 6 کاراکتر باشد."),
});

export const registerSchema = z.object({
  name: z
    .string()
    .min(2, "نام وارد شده کوتاه است.")
    .max(30, "نام وارد شده بلند است."),
  email: z.email(),
  password: z.string().min(6, "رمز عبور باید حداقل 6 کاراکتر باشد."),
});

export const bookSchema = z
  .object({
    title: z
      .string()
      .min(2, "نام کتاب کوتاه است")
      .max(50, "نام کتاب طولانی است")
      .trim(),
    author: z
      .string()
      .min(2, "نام نویسنده کوتاه است")
      .max(50, "نام نویسنده طولانی است")
      .trim(),
    category: z
      .string()
      .min(2, "دسته بندی کوتاه است")
      .max(10, "دسته بندی طولانی است")
      .trim(),
    callNo: z
      .string()
      .min(2, "شماره ثبت کوتاه است")
      .max(6, "شماره ثبت طولانی است")
      .trim(),
    copies: z.number().min(0).max(1000),
  })
  .required();

export const memberSchema = z
  .object({
    name: z
      .string()
      .min(2, "نام وارد شده کوتاه است.")
      .max(30, "نام وارد شده بلند است."),
    phone: z
      .string()
      .min(11, "شماره وارد شده باید 11 رقمی باشد.")
      .max(11, "شماره وارد شده باید 11 رقمی باشد."),
  })
  .required();

export const loanSchema = z
  .object({
    bookId: z.uuid(),
    memberId: z.uuid(),
    days: z.number().min(1),
  })
  .required();
