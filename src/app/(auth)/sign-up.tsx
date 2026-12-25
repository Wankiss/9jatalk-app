import { AuthScreen } from '@/components/auth-screen';

export default function SignUpScreen() {
  return (
    <AuthScreen
      title="Create your account"
      subtitle="Join our 100+ students and learn a new language today"
      buttonLabel="Sign Up"
      showPassword
      switchPrompt="Already have an account?"
      switchLabel="Log in"
      switchHref="/sign-in"
    />
  );
}
