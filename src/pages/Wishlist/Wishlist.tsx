import { Link } from "react-router-dom";
import { ActionIcon, Button, Container, SimpleGrid, Title, Tooltip } from "@mantine/core";
import { HeartOff } from "lucide-react";
import { useWishlist } from "../../services/context/wishlistContext";
import PosterCard from "../../components/PosterCard/PosterCard";
import { EmptyState } from "../../components/Feedback/Feedback";

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <Container size="xl" py="xl">
      <title>Wishlist · MovieMania</title>
      <Title order={1} size="h2" mb="lg">
        My wishlist
      </Title>

      {wishlist.length === 0 ? (
        <EmptyState
          icon={<HeartOff size={40} />}
          title="Your wishlist is empty"
          message="Tap the heart on any movie to save it here."
          action={
            <Button component={Link} to="/movies" variant="light">
              Browse movies
            </Button>
          }
        />
      ) : (
        <SimpleGrid cols={{ base: 2, xs: 3, sm: 4, lg: 5 }} spacing="lg" verticalSpacing="xl">
          {wishlist.map((movie) => (
            <PosterCard
              key={movie.id}
              to={`/movies/${movie.id}`}
              image={movie.coverImg}
              title={movie.title}
              subtitle={`${movie.year} · ${movie.genre}`}
              actions={
                <Tooltip label="Remove from wishlist">
                  <ActionIcon
                    variant="default"
                    onClick={() => removeFromWishlist(movie.id)}
                    aria-label={`Remove ${movie.title} from wishlist`}
                  >
                    <HeartOff size={16} />
                  </ActionIcon>
                </Tooltip>
              }
            />
          ))}
        </SimpleGrid>
      )}
    </Container>
  );
}
