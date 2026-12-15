import { Link, useNavigate, useParams } from "react-router-dom";
import { Badge, Button, Container, Group, Stack, Text, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ArrowLeft, Heart, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useDeleteMovie, useMovie } from "../../services/queries";
import { useAuth } from "../../services/context/authContext";
import { useWishlist } from "../../services/context/wishlistContext";
import { useRequireAuth } from "../../hooks/useRequireAuth";
import ConfirmModal from "../../components/ConfirmModal/ConfirmModal";
import { ErrorState, PageLoader } from "../../components/Feedback/Feedback";
import classes from "../../styles/detail.module.css";

export default function MoviesDetail() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { data: movie, isPending, isError, refetch } = useMovie(id);
  const deleteMovie = useDeleteMovie();
  const { auth, isAdmin } = useAuth();
  const requireAuth = useRequireAuth();
  const { isInWishlist, toggleWishlist, removeFromWishlist } = useWishlist();
  const [deleteOpened, deleteModal] = useDisclosure(false);

  if (isPending) return <PageLoader />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const liked = isInWishlist(movie.id);

  const confirmDelete = () => {
    deleteMovie.mutate(movie.id, {
      onSuccess: () => {
        removeFromWishlist(movie.id);
        toast.success(`"${movie.title}" deleted`);
        navigate("/movies");
      },
      onError: () => toast.error("Could not delete the movie"),
    });
  };

  return (
    <section className={classes.backdrop} style={{ backgroundImage: `url(${movie.coverImg})` }}>
      <title>{`${movie.title} · Frameline`}</title>
      <Container size="lg" className={classes.content}>
        <img className={classes.poster} src={movie.coverImg} alt={movie.title} />
        <Stack gap="md" maw={640}>
          <Title order={1}>
            {movie.title}{" "}
            <Text span inherit c="dimmed" fw={400}>
              ({movie.year})
            </Text>
          </Title>
          <Group gap="xs">
            <Badge variant="outline" color="gray">
              {movie.genre}
            </Badge>
          </Group>
          {movie.overview && (
            <Text size="lg" lh={1.6}>
              {movie.overview}
            </Text>
          )}
          <Text c="dimmed">
            <Text span fw={600} c="white">
              Director:
            </Text>{" "}
            {movie.artist}
          </Text>

          <Group mt="lg">
            <Button
              variant="default"
              leftSection={<ArrowLeft size={16} />}
              onClick={() => navigate("/movies")}
            >
              Back
            </Button>
            <Button
              variant={liked ? "filled" : "light"}
              leftSection={<Heart size={16} fill={liked ? "currentColor" : "none"} />}
              onClick={() => requireAuth(() => toggleWishlist(movie), "Sign in to save movies to your wishlist")}
            >
              {liked ? "In wishlist" : "Add to wishlist"}
            </Button>
            {auth && (
              <Button
                component={Link}
                to={`/edit-movies/${movie.id}`}
                variant="default"
                leftSection={<Pencil size={16} />}
              >
                Edit
              </Button>
            )}
            {isAdmin && (
              <Button
                color="red"
                variant="outline"
                leftSection={<Trash2 size={16} />}
                onClick={deleteModal.open}
              >
                Delete
              </Button>
            )}
          </Group>
        </Stack>
      </Container>

      <ConfirmModal
        opened={deleteOpened}
        onClose={deleteModal.close}
        onConfirm={confirmDelete}
        loading={deleteMovie.isPending}
        title="Delete movie?"
        message={`"${movie.title}" will be permanently removed.`}
        confirmLabel="Delete"
      />
    </section>
  );
}
