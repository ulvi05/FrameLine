import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Badge,
  Burger,
  Button,
  Container,
  Drawer,
  Group,
  Stack,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../../services/context/authContext";
import { useWishlist } from "../../services/context/wishlistContext";
import ConfirmModal from "../ConfirmModal/ConfirmModal";
import classes from "./Header.module.css";

interface NavItem {
  to: string;
  label: string;
  count?: number;
}

export default function Header() {
  const { auth, logout } = useAuth();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const [drawerOpened, drawer] = useDisclosure(false);
  const [logoutOpened, logoutModal] = useDisclosure(false);

  const items: NavItem[] = auth
    ? [
        { to: "/", label: "Home" },
        { to: "/movies", label: "Movies" },
        { to: "/add-movies", label: "Add movie" },
        { to: "/wishlist", label: "Wishlist", count: wishlist.length },
      ]
    : [
        { to: "/login", label: "Login" },
        { to: "/register", label: "Register" },
      ];

  const links = items.map((item) => (
    <NavLink
      key={item.to}
      to={item.to}
      end
      onClick={drawer.close}
      className={({ isActive }) =>
        isActive ? `${classes.link} ${classes.active}` : classes.link
      }
    >
      {item.label}
      {item.count ? (
        <Badge size="xs" circle color="red">
          {item.count}
        </Badge>
      ) : null}
    </NavLink>
  ));

  const logoutButton = auth && (
    <Button
      color="red"
      variant="light"
      leftSection={<LogOut size={16} />}
      onClick={() => {
        drawer.close();
        logoutModal.open();
      }}
    >
      Logout
    </Button>
  );

  const handleLogout = () => {
    logout();
    logoutModal.close();
    toast.success("Logged out. See you later!");
    navigate("/login");
  };

  return (
    <Container size="xl" h="100%">
      <Group h="100%" justify="space-between">
        <Link to="/" className={classes.logo}>
          MovieMania
        </Link>

        <Group gap={4} visibleFrom="md">
          {links}
          {logoutButton}
        </Group>

        <Burger
          opened={drawerOpened}
          onClick={drawer.toggle}
          hiddenFrom="md"
          aria-label="Toggle navigation"
        />
      </Group>

      <Drawer
        opened={drawerOpened}
        onClose={drawer.close}
        position="right"
        size="xs"
        title="MovieMania"
        hiddenFrom="md"
      >
        <Stack gap="xs">
          {links}
          {logoutButton}
        </Stack>
      </Drawer>

      <ConfirmModal
        opened={logoutOpened}
        onClose={logoutModal.close}
        onConfirm={handleLogout}
        title="Log out?"
        message="You will need to sign in again to see your movies."
        confirmLabel="Log out"
      />
    </Container>
  );
}
