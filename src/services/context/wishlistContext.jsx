import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import PropTypes from "prop-types";

const WishlistContext = createContext(null);

const WISHLIST_KEY = "wishlist:v1";
const LEGACY_WISHLIST_KEY = "wishlist";

const readStoredWishlist = () => {
  const raw =
    localStorage.getItem(WISHLIST_KEY) ??
    localStorage.getItem(LEGACY_WISHLIST_KEY);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    const initial = readStoredWishlist();
    localStorage.removeItem(LEGACY_WISHLIST_KEY);
    return initial;
  });

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const checkWishlist = useCallback(
    (id) => wishlist.find((x) => x.id === id),
    [wishlist]
  );

  const addToWishlist = useCallback((payload) => {
    setWishlist((current) => [...current, payload]);
  }, []);

  const removeFromWishlist = useCallback((id) => {
    setWishlist((current) => current.filter((x) => x.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      wishlist,
      addToWishlist,
      removeFromWishlist,
      setWishlist,
      checkWishlist,
    }),
    [wishlist, addToWishlist, removeFromWishlist, checkWishlist]
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
};

WishlistProvider.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
};

// eslint-disable-next-line react-refresh/only-export-components -- hook bilərəkdən provider ilə eyni faylda saxlanılır
export const useWishlist = () => {
  return useContext(WishlistContext);
};
