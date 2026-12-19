import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AuthShell, { Field } from "../../components/AuthShell/AuthShell";
import { useAuth } from "../../hooks/useAuth";

export default function Register() {
  const { signUp } = useAuth();
  const location = useLocation();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      await signUp({ username, email, password }, location.state?.from);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Your account wasn't created. Try again."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Create an account"
      intro="Watch, search and keep your favorites."
      error={error}
      submitLabel={busy ? "Creating account…" : "Create account"}
      busy={busy}
      onSubmit={submit}
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" state={location.state}>
            Sign in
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
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <Field
        label="Password"
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
    </AuthShell>
  );
}
