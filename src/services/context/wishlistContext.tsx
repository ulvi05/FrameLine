import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Movie } from "../../types";

interface WishlistContextValue {
  wishlist: Movie[];
  isInWishlist: (id: string) => boolean;
  toggleWishlist: (movie: Movie) => void;
  removeFromWishlist: (id: string) => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

const WISHLIST_KEY = "wishlist:v1";
const LEGACY_WISHLIST_KEY = "wishlist";

function readStoredWishlist(): Movie[] {
  const raw =
    localStorage.getItem(WISHLIST_KEY) ??
    localStorage.getItem(LEGACY_WISHLIST_KEY);
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Movie[]) : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<Movie[]>(readStoredWishlist);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    localStorage.removeItem(LEGACY_WISHLIST_KEY);
  }, [wishlist]);

  const isInWishlist = useCallback(
    (id: string) => wishlist.some((movie) => movie.id === id),
    [wishlist]
  );

  const toggleWishlist = useCallback((movie: Movie) => {
    setWishlist((current) =>
      current.some((m) => m.id === movie.id)
        ? current.filter((m) => m.id !== movie.id)
        : [...current, movie]
    );
  }, []);

  const removeFromWishlist = useCallback((id: string) => {
    setWishlist((current) => current.filter((movie) => movie.id !== id));
  }, []);

  const value = useMemo(
    () => ({ wishlist, isInWishlist, toggleWishlist, removeFromWishlist }),
    [wishlist, isInWishlist, toggleWishlist, removeFromWishlist]
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within WishlistProvider");
  return context;
}
