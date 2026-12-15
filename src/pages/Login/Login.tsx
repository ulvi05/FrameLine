import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Anchor, Button, Center, Paper, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { LogoMark } from "../../components/Logo/Logo";
import { toast } from "sonner";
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
