import { Link, Navigate, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Anchor, Button, Center, Paper, PasswordInput, Stack, Text, TextInput, Title } from "@mantine/core";
import { LogoMark } from "../../components/Logo/Logo";
import { toast } from "sonner";
import { usersApi } from "../../services/api/api";
import { useAuth } from "../../services/context/authContext";
import { registerSchema, type RegisterValues } from "../../validation/user";
import classes from "../../styles/auth.module.css";

export default function Register() {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({ resolver: zodResolver(registerSchema) });

  if (auth) return <Navigate to="/" replace />;

  const onSubmit = async (values: RegisterValues) => {
    try {
      const [emailTaken, usernameTaken] = await Promise.all([
        usersApi.findByEmail(values.email),
        usersApi.findByUsername(values.username),
      ]);
      if (emailTaken) {
        setError("email", { message: "Email is already taken" });
        return;
      }
      if (usernameTaken) {
        setError("username", { message: "Username is already taken" });
        return;
      }

      await usersApi.create({
        email: values.email,
        username: values.username,
        password: values.password,
        role: "client",
        basket: [],
      });
      toast.success(`Welcome, ${values.username}! You can sign in now.`);
      navigate("/login");
    } catch {
      toast.error("Could not create the account. Please try again.");
    }
  };

  return (
    <div className={classes.wrapper}>
      <title>Sign up · Frameline</title>
      <Paper className={classes.card} p="xl" radius="lg" withBorder>
        <Center mb="md">
          <LogoMark size={44} />
        </Center>
        <Title order={2} ta="center">
          Create account
        </Title>
        <Text c="dimmed" size="sm" ta="center" mt={4} mb="lg">
          Start building your movie collection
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
            <TextInput
              label="Username"
              autoComplete="username"
              {...register("username")}
              error={errors.username?.message}
            />
            <PasswordInput
              label="Password"
              autoComplete="new-password"
              {...register("password")}
              error={errors.password?.message}
            />
            <PasswordInput
              label="Confirm password"
              autoComplete="new-password"
              {...register("cpassword")}
              error={errors.cpassword?.message}
            />
            <Button type="submit" size="md" mt="sm" fullWidth loading={isSubmitting}>
              Sign up
            </Button>
          </Stack>
        </form>

        <Text size="sm" ta="center" mt="lg" c="dimmed">
          Already have an account?{" "}
          <Anchor component={Link} to="/login" fw={600}>
            Sign in
          </Anchor>
        </Text>
      </Paper>
    </div>
  );
}
