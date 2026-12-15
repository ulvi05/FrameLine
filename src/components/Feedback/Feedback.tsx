import type { ReactNode } from "react";
import { Button, Center, Loader, Stack, Text, Title } from "@mantine/core";

export function PageLoader() {
  return (
    <Center h="60vh">
      <Loader color="red" />
    </Center>
  );
}

interface StateProps {
  title: string;
  message?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, message, icon, action }: StateProps) {
  return (
    <Center py={80}>
      <Stack align="center" gap="sm" maw={420} ta="center">
        {icon}
        <Title order={3}>{title}</Title>
        {message && <Text c="dimmed">{message}</Text>}
        {action}
      </Stack>
    </Center>
  );
}

export function ErrorState({ onRetry }: { onRetry?: () => void }) {
  return (
    <EmptyState
      title="Something went wrong"
      message="We could not load the data. Please try again."
      action={
        onRetry && (
          <Button variant="light" onClick={onRetry}>
            Try again
          </Button>
        )
      }
    />
  );
}
