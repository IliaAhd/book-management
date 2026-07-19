import z from "zod";

export const loginSchema = z.object({
  email: z.email("ایمیل وارد شده معتبر نیست.").trim().toLowerCase(),
  password: z
    .string("رمز عبور الزامی است.")
    .min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد.")
    .max(50, "رمز عبور نباید بیشتر از ۵۰ کاراکتر باشد.")
    .trim(),
});

export const registerSchema = z.object({
  name: z
    .string()
    .min(2, "نام وارد شده کوتاه است.")
    .max(50, "نام وارد شده بلند است."),
  email: z.email("ایمیل وارد شده معتبر نیست.").trim().toLowerCase(),
  password: z.string().min(6, "رمز عبور باید حداقل 6 کاراکتر باشد."),
});

export const bookSchema = z
  .object({
    title: z
      .string()
      .min(2, "نام کتاب کوتاه است.")
      .max(50, "نام کتاب طولانی است.")
      .trim(),
    author: z
      .string()
      .min(2, "نام نویسنده کوتاه است.")
      .max(50, "نام نویسنده طولانی است.")
      .trim(),
    category: z
      .string()
      .min(2, "دسته بندی کوتاه است.")
      .max(10, "دسته بندی طولانی است.")
      .trim(),
    callNo: z
      .string()
      .min(2, "شماره ثبت کوتاه است.")
      .max(6, "شماره ثبت طولانی است.")
      .toUpperCase()
      .trim(),
    copies: z
      .number("تعداد نسخه باید عدد باشد.")
      .min(1, "تعداد نسخه باید حداقل ۱ باشد.")
      .max(9999, "تعداد نسخه نباید بیشتر از ۹۹۹۹ باشد.")
      .int("تعداد نسخه باید عدد صحیح باشد."),
  })
  .required();

export type BookSchemaType = z.infer<typeof bookSchema>;

export const memberSchema = z
  .object({
    name: z
      .string()
      .min(2, "نام وارد شده کوتاه است.")
      .max(30, "نام وارد شده بلند است.")
      .trim(),
    phone: z
      .string()
      .min(11, "شماره وارد شده باید 11 رقمی باشد.")
      .max(11, "شماره وارد شده باید 11 رقمی باشد.")
      .regex(/^09[0-9]{9}$/, "شماره تماس معتبر نیست (مثال: 09123456789)")
      .trim(),
  })
  .required();

export const loanSchema = z
  .object({
    bookId: z.uuid("شناسه کتاب معتبر نیست."),
    memberId: z.uuid("شناسه کتاب معتبر نیست."),
    days: z.number().min(1, "مدت امانت باید حداقل ۱ روز باشد."),
  })
  .required();
