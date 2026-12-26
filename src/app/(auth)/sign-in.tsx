import { useSignIn } from '@clerk/expo';

import { AuthScreen } from '@/components/auth-screen';
import { getErrorMessage } from '@/lib/clerk-errors';

export default function SignInScreen() {
  const { signIn } = useSignIn();

  async function sendCode(emailAddress: string) {
    const { error } = await signIn.emailCode.sendCode({ emailAddress });
    return error ? getErrorMessage(error) : null;
  }

  async function verifyCode(code: string) {
    const { error } = await signIn.emailCode.verifyCode({ code });
    if (error) return getErrorMessage(error);

    if (signIn.status !== 'complete') {
      return 'This account needs another sign-in step that the app does not support yet.';
    }

    // Activating the session makes the root layout show Home.
    const { error: finalizeError } = await signIn.finalize();
    return finalizeError ? getErrorMessage(finalizeError) : null;
  }

  return (
    <AuthScreen
      title="Login"
      subtitle="Sign into your account to continue learning"
      buttonLabel="Sign In"
      onSubmit={sendCode}
      onVerify={verifyCode}
      switchPrompt="New to 9jaTalk?"
      switchLabel="Sign up"
      switchHref="/sign-up"
    />
  );
}
