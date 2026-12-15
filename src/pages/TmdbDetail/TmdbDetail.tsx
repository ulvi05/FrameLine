import { useNavigate, useParams } from "react-router-dom";
import { Badge, Button, Container, Group, Stack, Text, Title } from "@mantine/core";
import { ArrowLeft, Play, Star } from "lucide-react";
import { useTmdbMovie } from "../../services/queries";
import { hasTmdbKey, tmdbImage } from "../../services/api/tmdb";
import { EmptyState, ErrorState, PageLoader } from "../../components/Feedback/Feedback";
import classes from "../../styles/detail.module.css";

export default function TmdbDetail() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { data: movie, isPending, isError, refetch } = useTmdbMovie(id);

  if (!hasTmdbKey) {
    return (
      <EmptyState
        title="TMDB is not configured"
        message="Add VITE_TMDB_API_KEY to your .env file to see movie details."
      />
    );
  }
  if (isPending) return <PageLoader />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const trailer = movie.videos?.results.find(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );
  const cast = movie.credits?.cast.slice(0, 8) ?? [];
  const year = movie.release_date?.slice(0, 4);
  const poster = tmdbImage(movie.poster_path);
  const backdrop = tmdbImage(movie.backdrop_path, "original");

  return (
    <section
      className={classes.backdrop}
      style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined}
    >
      <title>{`${movie.title} · MovieMania`}</title>
      <Container size="lg" className={classes.content}>
        {poster && <img className={classes.poster} src={poster} alt={movie.title} />}

        <Stack gap="md" maw={720}>
          <div>
            <Title order={1}>
              {movie.title}{" "}
              {year && (
                <Text span inherit c="dimmed" fw={400}>
                  ({year})
                </Text>
              )}
            </Title>
            {movie.tagline && (
              <Text c="dimmed" fs="italic" mt={4}>
                {movie.tagline}
              </Text>
            )}
          </div>

          <Group gap="lg" c="dimmed">
            <Group gap={4}>
              <Star size={18} className={classes.star} fill="currentColor" />
              <Text fw={700} c="white">
                {movie.vote_average.toFixed(1)}
              </Text>
            </Group>
            {movie.runtime ? <Text>{movie.runtime} min</Text> : null}
          </Group>

          <Group gap="xs">
            {movie.genres.map((genre) => (
              <Badge key={genre.id} variant="outline" color="gray">
                {genre.name}
              </Badge>
            ))}
          </Group>

          <Text lh={1.7}>{movie.overview}</Text>

          {cast.length > 0 && (
            <Text c="dimmed" size="sm" lh={1.6}>
              <Text span fw={600} c="white">
                Cast:
              </Text>{" "}
              {cast.map((person) => person.name).join(", ")}
            </Text>
          )}

          <Group mt="lg">
            {trailer && (
              <Button
                component="a"
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noopener noreferrer"
                size="md"
                leftSection={<Play size={16} fill="currentColor" />}
              >
                Watch trailer
              </Button>
            )}
            <Button
              variant="default"
              size="md"
              leftSection={<ArrowLeft size={16} />}
              onClick={() => navigate(-1)}
            >
              Go back
            </Button>
          </Group>
        </Stack>
      </Container>
    </section>
  );
}
