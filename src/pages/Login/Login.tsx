import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Anchor,
  Button,
  Center,
  Divider,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { FlaskConical } from "lucide-react";
import { LogoMark } from "../../components/Logo/Logo";
import { toast } from "sonner";
import { DEMO_ACCOUNT } from "../../config/constants";
import { usersApi } from "../../services/api/api";
import { useAuth } from "../../services/context/authContext";
import { loginSchema, type LoginValues } from "../../validation/user";
import classes from "../../styles/auth.module.css";

export default function Login() {
  const navigate = useNavigate();
  const { auth, login } = useAuth();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? "/";
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  if (auth) return <Navigate to={from} replace />;

  const onSubmit = async (values: LoginValues) => {
    try {
      const user = await usersApi.findByEmail(values.email);
      if (!user || user.password !== values.password) {
        toast.error("Email or password is incorrect");
        return;
      }
      login(user);
      toast.success(`Welcome back, ${user.username}!`);
      navigate(from, { replace: true });
    } catch {
      toast.error("Could not reach the server. Please try again.");
    }
  };

  const signInAsDemo = () => {
    if (!DEMO_ACCOUNT) return;
    setValue("email", DEMO_ACCOUNT.email);
    setValue("password", DEMO_ACCOUNT.password);
    void handleSubmit(onSubmit)();
  };

  return (
    <div className={classes.wrapper}>
      <title>Sign in · Frameline</title>
      <Paper className={classes.card} p="xl" radius="lg" withBorder>
        <Center mb="md">
          <LogoMark size={44} />
        </Center>
        <Title order={2} ta="center">
          Welcome back
        </Title>
        <Text c="dimmed" size="sm" ta="center" mt={4} mb="lg">
          Sign in to continue to Frameline
        </Text>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Stack>
            <TextInput
              label="Email"
              type="email"
              autoComplete="email"
              {...register("email")}
              error={errors.email?.message}
            />
            <PasswordInput
              label="Password"
              autoComplete="current-password"
              {...register("password")}
              error={errors.password?.message}
            />
            <Button type="submit" size="md" mt="sm" fullWidth loading={isSubmitting}>
              Sign in
            </Button>
          </Stack>
        </form>

        {DEMO_ACCOUNT && (
          <>
            <Divider label="Just looking around?" labelPosition="center" my="lg" />
            <Button
              variant="default"
              fullWidth
              leftSection={<FlaskConical size={16} />}
              onClick={signInAsDemo}
              disabled={isSubmitting}
            >
              Try the demo account
            </Button>
            <Text size="xs" c="dimmed" ta="center" mt={6}>
              Signs you in as {DEMO_ACCOUNT.email} (regular user)
            </Text>
          </>
        )}

        <Text size="sm" ta="center" mt="lg" c="dimmed">
          Don&apos;t have an account?{" "}
          <Anchor component={Link} to="/register" fw={600}>
            Create one
          </Anchor>
        </Text>
      </Paper>
    </div>
  );
}
