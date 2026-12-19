import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AuthShell, { Field } from "../../components/AuthShell/AuthShell";
import { useAuth } from "../../hooks/useAuth";

export default function Login() {
  const { signIn } = useAuth();
  const location = useLocation();
  const from: string | undefined = location.state?.from;
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      await signIn({ username, password }, from);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "You weren't signed in. Try again."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Sign in"
      intro={
        from
          ? "Sign in to continue."
          : "Watch, search and keep your favorites."
      }
      error={error}
      submitLabel={busy ? "Signing in…" : "Sign in"}
      busy={busy}
      onSubmit={submit}
      footer={
        <>
          New here?{" "}
          <Link to="/register" state={location.state}>
            Create an account
          </Link>
        </>
      }
    >
      <Field
        label="Username"
        autoComplete="username"
        autoCapitalize="none"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
      />
      <Field
        label="Password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
    </AuthShell>
  );
}
