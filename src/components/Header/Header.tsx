import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Avatar,
  Badge,
  Burger,
  Button,
  Container,
  Divider,
  Drawer,
  Group,
  Menu,
  Stack,
  Text,
  UnstyledButton,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ChevronDown, Heart, LogOut, Plus } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../../services/context/authContext";
import { useWishlist } from "../../services/context/wishlistContext";
import { useUser } from "../../services/queries";
import ConfirmModal from "../ConfirmModal/ConfirmModal";
import Logo, { LogoMark } from "../Logo/Logo";
import classes from "./Header.module.css";

interface NavItem {
  to: string;
  label: string;
  count?: number;
}

export default function Header() {
  const { auth, logout } = useAuth();
  const { wishlist } = useWishlist();
  const { data: user } = useUser(auth?.userId);
  const navigate = useNavigate();
  const [drawerOpened, drawer] = useDisclosure(false);
  const [logoutOpened, logoutModal] = useDisclosure(false);

  const items: NavItem[] = [
    { to: "/", label: "Home" },
    { to: "/movies", label: "Movies" },
    ...(auth ? [{ to: "/wishlist", label: "Wishlist", count: wishlist.length }] : []),
  ];

  const links = items.map((item) => (
    <NavLink
      key={item.to}
      to={item.to}
      end
      onClick={drawer.close}
      className={({ isActive }) => (isActive ? `${classes.link} ${classes.active}` : classes.link)}
    >
      {item.label}
      {item.count ? (
        <Badge size="xs" circle color="red">
          {item.count}
        </Badge>
      ) : null}
    </NavLink>
  ));

  const initials = (user?.username ?? "").slice(0, 2).toUpperCase() || null;

  const handleLogout = () => {
    logout();
    logoutModal.close();
    toast.success("Logged out. See you later!");
    navigate("/");
  };

  return (
    <Container size="xl" h="100%">
      <Group h="100%" justify="space-between" wrap="nowrap">
        <Group gap="xl" wrap="nowrap">
          <Logo />
          <Group gap={4} visibleFrom="md">
            {links}
          </Group>
        </Group>

        <Group gap="sm" wrap="nowrap">
          {auth ? (
            <>
              <Button
                component={Link}
                to="/add-movies"
                variant="light"
                leftSection={<Plus size={16} />}
                visibleFrom="sm"
              >
                Add movie
              </Button>

              <Menu position="bottom-end" width={240} shadow="lg" withinPortal>
                <Menu.Target>
                  <UnstyledButton className={classes.userButton} aria-label="Account menu">
                    <Avatar size={34} radius="xl" color="red" variant="filled">
                      {initials}
                    </Avatar>
                    <ChevronDown size={14} />
                  </UnstyledButton>
                </Menu.Target>
                <Menu.Dropdown>
                  <div className={classes.menuUser}>
                    <Text fw={600} size="sm" truncate>
                      {user?.username ?? "Account"}
                    </Text>
                    {user?.email && (
                      <Text size="xs" c="dimmed" truncate>
                        {user.email}
                      </Text>
                    )}
                    {auth.role === "admin" && (
                      <Badge size="xs" variant="light" mt={6}>
                        Admin
                      </Badge>
                    )}
                  </div>
                  <Menu.Divider />
                  <Menu.Item
                    component={Link}
                    to="/wishlist"
                    leftSection={<Heart size={16} />}
                    rightSection={
                      wishlist.length ? (
                        <Badge size="xs" circle color="red">
                          {wishlist.length}
                        </Badge>
                      ) : null
                    }
                  >
                    Wishlist
                  </Menu.Item>
                  <Menu.Item component={Link} to="/add-movies" leftSection={<Plus size={16} />}>
                    Add movie
                  </Menu.Item>
                  <Menu.Divider />
                  <Menu.Item
                    color="red"
                    leftSection={<LogOut size={16} />}
                    onClick={logoutModal.open}
                  >
                    Log out
                  </Menu.Item>
                </Menu.Dropdown>
              </Menu>
            </>
          ) : (
            <>
              <Button component={Link} to="/login" variant="subtle" color="gray" visibleFrom="sm">
                Sign in
              </Button>
              <Button component={Link} to="/register" visibleFrom="sm">
                Sign up
              </Button>
            </>
          )}

          <Burger
            opened={drawerOpened}
            onClick={drawer.toggle}
            hiddenFrom="md"
            size="sm"
            aria-label="Toggle navigation"
          />
        </Group>
      </Group>

      <Drawer
        opened={drawerOpened}
        onClose={drawer.close}
        position="right"
        size="xs"
        hiddenFrom="md"
        title={
          <Group gap="xs">
            <LogoMark size={28} />
            <Text fw={800}>Frameline</Text>
          </Group>
        }
      >
        <Stack gap="xs">
          {links}
          <Divider my="xs" />
          {auth ? (
            <>
              <Button
                component={Link}
                to="/add-movies"
                variant="light"
                leftSection={<Plus size={16} />}
                onClick={drawer.close}
              >
                Add movie
              </Button>
              <Button
                variant="subtle"
                color="red"
                leftSection={<LogOut size={16} />}
                onClick={() => {
                  drawer.close();
                  logoutModal.open();
                }}
              >
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button component={Link} to="/login" variant="default" onClick={drawer.close}>
                Sign in
              </Button>
              <Button component={Link} to="/register" onClick={drawer.close}>
                Sign up
              </Button>
            </>
          )}
        </Stack>
      </Drawer>

      <ConfirmModal
        opened={logoutOpened}
        onClose={logoutModal.close}
        onConfirm={handleLogout}
        title="Log out?"
        message="You can keep browsing movies, but you'll need to sign in to add or save them."
        confirmLabel="Log out"
      />
    </Container>
  );
}
