import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ActionIcon,
  Button,
  Container,
  Group,
  SimpleGrid,
  TextInput,
  Title,
  Tooltip,
} from "@mantine/core";
import { Clapperboard, Heart, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useDeleteMovie, useMovies } from "../../services/queries";
import { useAuth } from "../../services/context/authContext";
import { useWishlist } from "../../services/context/wishlistContext";
import { useRequireAuth } from "../../hooks/useRequireAuth";
import PosterCard, { PosterCardSkeleton } from "../../components/PosterCard/PosterCard";
import ConfirmModal from "../../components/ConfirmModal/ConfirmModal";
import { EmptyState, ErrorState } from "../../components/Feedback/Feedback";
import type { Movie } from "../../types";

const GRID_COLS = { base: 2, xs: 3, sm: 4, lg: 5 };

export default function Movies() {
  const { data: movies, isPending, isError, refetch } = useMovies();
  const deleteMovie = useDeleteMovie();
  const { auth, isAdmin } = useAuth();
  const requireAuth = useRequireAuth();
  const { isInWishlist, toggleWishlist, removeFromWishlist } = useWishlist();
  const [search, setSearch] = useState("");
  const [toDelete, setToDelete] = useState<Movie | null>(null);

  const query = search.trim().toLowerCase();
  const filtered = movies?.filter((movie) => movie.title.toLowerCase().includes(query)) ?? [];

  const confirmDelete = () => {
    if (!toDelete) return;
    deleteMovie.mutate(toDelete.id, {
      onSuccess: () => {
        removeFromWishlist(toDelete.id);
        toast.success(`"${toDelete.title}" deleted`);
        setToDelete(null);
      },
      onError: () => toast.error("Could not delete the movie"),
    });
  };

  return (
    <Container size="xl" py="xl">
      <title>Movies · Frameline</title>

      <Group justify="space-between" mb="lg">
        <Title order={1} size="h2">
          Movies
        </Title>
        <Group>
          <TextInput
            placeholder="Search by title"
            leftSection={<Search size={16} />}
            value={search}
            onChange={(event) => setSearch(event.currentTarget.value)}
            aria-label="Search movies"
          />
          {auth && (
            <Button component={Link} to="/add-movies" leftSection={<Plus size={16} />}>
              Add movie
            </Button>
          )}
        </Group>
      </Group>

      {isError ? (
        <ErrorState onRetry={() => refetch()} />
      ) : isPending ? (
        <SimpleGrid cols={GRID_COLS} spacing="lg">
          {Array.from({ length: 10 }, (_, i) => (
            <PosterCardSkeleton key={i} />
          ))}
        </SimpleGrid>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Clapperboard size={40} />}
          title={query ? "No matches" : "No movies yet"}
          message={query ? `Nothing matches "${search}".` : "Add your first movie."}
        />
      ) : (
        <SimpleGrid cols={GRID_COLS} spacing="lg" verticalSpacing="xl">
          {filtered.map((movie) => {
            const liked = isInWishlist(movie.id);
            const wishLabel = liked ? "Remove from wishlist" : "Add to wishlist";
            return (
              <PosterCard
                key={movie.id}
                to={`/movies/${movie.id}`}
                image={movie.coverImg}
                title={movie.title}
                subtitle={`${movie.year} · ${movie.genre}`}
                actions={
                  <>
                    <Tooltip label={wishLabel}>
                      <ActionIcon
                        variant={liked ? "filled" : "default"}
                        color="red"
                        onClick={() => requireAuth(() => toggleWishlist(movie), "Sign in to save movies to your wishlist")}
                        aria-label={wishLabel}
                      >
                        <Heart size={16} fill={liked ? "currentColor" : "none"} />
                      </ActionIcon>
                    </Tooltip>
                    {isAdmin && (
                      <Tooltip label="Delete">
                        <ActionIcon
                          variant="default"
                          onClick={() => setToDelete(movie)}
                          aria-label={`Delete ${movie.title}`}
                        >
                          <Trash2 size={16} />
                        </ActionIcon>
                      </Tooltip>
                    )}
                  </>
                }
              />
            );
          })}
        </SimpleGrid>
      )}

      <ConfirmModal
        opened={toDelete !== null}
        onClose={() => setToDelete(null)}
        onConfirm={confirmDelete}
        loading={deleteMovie.isPending}
        title="Delete movie?"
        message={`"${toDelete?.title ?? ""}" will be permanently removed.`}
        confirmLabel="Delete"
      />
    </Container>
  );
}
