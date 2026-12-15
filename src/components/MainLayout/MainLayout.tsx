import { Outlet } from "react-router-dom";
import { AppShell, Text } from "@mantine/core";
import Header from "../Header/Header";
import { hasTmdbKey } from "../../services/api/tmdb";
import classes from "./MainLayout.module.css";

export default function MainLayout() {
  return (
    <AppShell header={{ height: 64 }}>
      <AppShell.Header className={classes.header}>
        <Header />
      </AppShell.Header>
      <AppShell.Main className={classes.main}>
        <div className={classes.content}>
          <Outlet />
        </div>
        {hasTmdbKey && (
          <Text component="footer" size="xs" c="dimmed" className={classes.footer}>
            This product uses the TMDB API but is not endorsed or certified by TMDB.
          </Text>
        )}
      </AppShell.Main>
    </AppShell>
  );
}
