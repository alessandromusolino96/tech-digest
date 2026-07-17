import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsletterSchema, type NewsletterFormValues } from "../schemas/newsletter";

export function NewsletterForm() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      name: "",
      email: "",
      acceptUpdates: false,
    },
  });

  function onSubmit(data: NewsletterFormValues) {
    // Per ora niente backend: simuliamo il successo
    setSubmittedEmail(data.email);
    reset();
  }

  return (
    <form className="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form__field">
        <label className="form__label" htmlFor="name">
          Nome
        </label>
        <input id="name" className="form__input" type="text" autoComplete="name" {...register("name")} />
        {errors.name && (
          <p className="form__error" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="form__field">
        <label className="form__label" htmlFor="email">
          Email
        </label>
        <input id="email" className="form__input" type="email" autoComplete="email" {...register("email")} />
        {errors.email && (
          <p className="form__error" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="form__field">
        <label className="form__checkbox">
          <input type="checkbox" {...register("acceptUpdates")} />
          <span>Voglio ricevere il digest settimanale</span>
        </label>
        {errors.acceptUpdates && (
          <p className="form__error" role="alert">
            {errors.acceptUpdates.message}
          </p>
        )}
      </div>

      <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
        Iscriviti
      </button>

      {submittedEmail && (
        <p className="form__success" role="status">
          Iscrizione registrata per <strong>{submittedEmail}</strong> (demo).
        </p>
      )}

      <p className="form__hint">Validazione client-side con Zod + React Hook Form.</p>
    </form>
  );
}
