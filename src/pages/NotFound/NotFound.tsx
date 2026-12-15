import { Link } from "react-router-dom";
import { Button, Center, Stack, Text, Title } from "@mantine/core";

export default function NotFound() {
  return (
    <Center h="70vh" px="md">
      <title>Not found · MovieMania</title>
      <Stack align="center" gap="sm" ta="center">
        <Title fz={120} lh={1} c="red.7">
          404
        </Title>
        <Title order={2}>This page doesn&apos;t exist</Title>
        <Text c="dimmed" maw={420}>
          It looks like you followed a broken link or entered a URL that doesn&apos;t exist on
          this site.
        </Text>
        <Button component={Link} to="/" mt="md">
          Go to homepage
        </Button>
      </Stack>
    </Center>
  );
}
