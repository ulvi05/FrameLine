import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { MantineProvider } from "@mantine/core";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { ROUTES } from "./routers";
import { theme } from "./theme";
import { AuthProvider } from "./services/context/authContext";
import { WishlistProvider } from "./services/context/wishlistContext";

const router = createBrowserRouter(ROUTES);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 1, refetchOnWindowFocus: false },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MantineProvider theme={theme} forceColorScheme="dark">
        <Toaster theme="dark" richColors position="top-right" />
        <AuthProvider>
          <WishlistProvider>
            <RouterProvider router={router} />
          </WishlistProvider>
        </AuthProvider>
      </MantineProvider>
    </QueryClientProvider>
  );
}
