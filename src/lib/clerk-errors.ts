type ClerkErrorShape = {
  longMessage?: string;
  message?: string;
  errors?: { longMessage?: string; message?: string }[];
};

/** A message to show the learner for any error Clerk returns or throws. */
export function getErrorMessage(error: unknown) {
  const { longMessage, message, errors } = (error ?? {}) as ClerkErrorShape;
  return (
    errors?.[0]?.longMessage ??
    errors?.[0]?.message ??
    longMessage ??
    message ??
    'Something went wrong. Please try again.'
  );
}
