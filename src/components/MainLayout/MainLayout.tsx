import { Outlet } from "react-router-dom";
import { AppShell, Container, Group, Text } from "@mantine/core";
import { useWindowScroll } from "@mantine/hooks";
import Header from "../Header/Header";
import { LogoMark } from "../Logo/Logo";
import { hasTmdbKey } from "../../services/api/tmdb";
import classes from "./MainLayout.module.css";

export default function MainLayout() {
  const [scroll] = useWindowScroll();

  return (
    <AppShell header={{ height: 68 }}>
      <AppShell.Header className={classes.header} data-scrolled={scroll.y > 16 || undefined}>
        <Header />
      </AppShell.Header>
      <AppShell.Main className={classes.main}>
        <div className={classes.content}>
          <Outlet />
        </div>
        <footer className={classes.footer}>
          <Container size="xl">
            <Group justify="space-between" gap="xs">
              <Group gap={8}>
                <LogoMark size={20} />
                <Text size="sm" fw={700}>
                  Frameline
                </Text>
              </Group>
              {hasTmdbKey && (
                <Text size="xs" c="dimmed">
                  This product uses the TMDB API but is not endorsed or certified by TMDB.
                </Text>
              )}
            </Group>
          </Container>
        </footer>
      </AppShell.Main>
    </AppShell>
  );
}
