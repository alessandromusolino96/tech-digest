import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsletterSchema, type NewsletterFormValues } from "../schemas/newsletter";
import { subscribeNewsletter } from "../services/subscribe";

export function NewsletterForm() {
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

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

  async function onSubmit(data: NewsletterFormValues) {
    setSubmitError(null);

    try {
      const result = await subscribeNewsletter(data);
      setSubmittedEmail(result.email);
      reset();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Errore di iscrizione");
    }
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

      {submitError && (
        <p className="form__error" role="alert">
          {submitError}
        </p>
      )}

      {submittedEmail && (
        <p className="form__success" role="status">
          Iscrizione registrata per <strong>{submittedEmail}</strong>.
        </p>
      )}
    </form>
  );
}
