import { useSignUp } from '@clerk/expo';

import { AuthScreen } from '@/components/auth-screen';
import { getErrorMessage } from '@/lib/clerk-errors';

export default function SignUpScreen() {
  const { signUp } = useSignUp();

  async function sendCode(emailAddress: string, password: string) {
    if (!password) return 'Choose a password.';

    const { error } = await signUp.password({ emailAddress, password });
    if (error) return getErrorMessage(error);

    const { error: sendError } = await signUp.verifications.sendEmailCode();
    return sendError ? getErrorMessage(sendError) : null;
  }

  async function verifyCode(code: string) {
    const { error } = await signUp.verifications.verifyEmailCode({ code });
    if (error) return getErrorMessage(error);

    if (signUp.status !== 'complete') {
      return `Your account needs more details: ${signUp.missingFields.join(', ')}.`;
    }

    // Activating the session makes the root layout show Home.
    const { error: finalizeError } = await signUp.finalize();
    return finalizeError ? getErrorMessage(finalizeError) : null;
  }

  return (
    <AuthScreen
      title="Create your account"
      subtitle="Join our 100+ students and learn a new language today"
      buttonLabel="Sign Up"
      showPassword
      onSubmit={sendCode}
      onVerify={verifyCode}
      switchPrompt="Already have an account?"
      switchLabel="Log in"
      switchHref="/sign-in"
    />
  );
}
