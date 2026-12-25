import { AuthScreen } from '@/components/auth-screen';

export default function SignInScreen() {
  return (
    <AuthScreen
      title="Welcome back"
      subtitle="Sign in your account to continue learning"
      buttonLabel="Sign In"
      switchPrompt="New to 9jaTalk?"
      switchLabel="Sign up"
      switchHref="/sign-up"
    />
  );
}
