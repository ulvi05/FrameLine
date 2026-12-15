import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Anchor, Badge, Button, Container, Group, Text, Title } from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import { useMovies, useTrending } from "../../services/queries";
import { hasTmdbKey, tmdbImage } from "../../services/api/tmdb";
import PosterCard, { PosterCardSkeleton } from "../../components/PosterCard/PosterCard";
import heroFallback from "../../assets/images/sinema-img.jpg";
import classes from "./Home.module.css";

const SLIDE_SIZE = { base: "45%", xs: "33.333%", sm: "25%", md: "20%", lg: "16.666%" };

function PosterRow({ children }: { children: ReactNode }) {
  return (
    <Carousel
      slideSize={SLIDE_SIZE}
      slideGap="md"
      emblaOptions={{ align: "start", slidesToScroll: "auto", dragFree: true }}
      controlsOffset="xs"
      classNames={{ control: classes.control, slide: classes.slide }}
    >
      {children}
    </Carousel>
  );
}

function RowSkeleton() {
  return (
    <PosterRow>
      {Array.from({ length: 6 }, (_, i) => (
        <Carousel.Slide key={i}>
          <PosterCardSkeleton />
        </Carousel.Slide>
      ))}
    </PosterRow>
  );
}

export default function Home() {
  const movies = useMovies();
  const trending = useTrending();
  const hero = trending.data?.find((movie) => movie.backdrop_path);

  return (
    <>
      <title>Frameline</title>

      <section
        className={classes.hero}
        style={{
          backgroundImage: `url(${
            hero ? tmdbImage(hero.backdrop_path, "original") : heroFallback
          })`,
        }}
      >
        <Container size="xl" className={classes.heroInner}>
          {hero ? (
            <div className={classes.heroContent}>
              <Badge color="red" variant="light" size="lg">
                #1 Trending this week
              </Badge>
              <Title className={classes.heroTitle}>{hero.title}</Title>
              <Text className={classes.heroText} lineClamp={3}>
                {hero.overview}
              </Text>
              <Group mt="xl">
                <Button component={Link} to={`/tmdb/${hero.id}`} size="lg">
                  View details
                </Button>
                <Button component={Link} to="/movies" size="lg" variant="default">
                  Browse collection
                </Button>
              </Group>
            </div>
          ) : (
            <div className={classes.heroContent}>
              <Title className={classes.heroTitle}>Welcome to Frameline</Title>
              <Text className={classes.heroText}>Experience the magic of movies.</Text>
              <Group mt="xl">
                <Button component={Link} to="/movies" size="lg">
                  Browse movies
                </Button>
              </Group>
            </div>
          )}
        </Container>
      </section>

      <Container size="xl" pb={64}>
        {hasTmdbKey && (
          <section className={classes.row}>
            <Title order={2} size="h3" mb="md">
              Trending this week
            </Title>
            {trending.isPending ? (
              <RowSkeleton />
            ) : trending.isError ? (
              <Text c="dimmed">Could not load movies from TMDB.</Text>
            ) : (
              <PosterRow>
                {trending.data.map((movie) => (
                  <Carousel.Slide key={movie.id}>
                    <PosterCard
                      to={`/tmdb/${movie.id}`}
                      image={tmdbImage(movie.poster_path, "w342")}
                      title={movie.title}
                      subtitle={movie.release_date?.slice(0, 4)}
                      rating={movie.vote_average}
                    />
                  </Carousel.Slide>
                ))}
              </PosterRow>
            )}
          </section>
        )}

        <section className={classes.row}>
          <Group justify="space-between" align="baseline" mb="md">
            <Title order={2} size="h3">
              Collection
            </Title>
            <Anchor component={Link} to="/movies" c="dimmed" size="sm">
              See all
            </Anchor>
          </Group>
          {movies.isPending ? (
            <RowSkeleton />
          ) : movies.isError ? (
            <Text c="dimmed">Could not load your movies.</Text>
          ) : (
            <PosterRow>
              {movies.data.map((movie) => (
                <Carousel.Slide key={movie.id}>
                  <PosterCard
                    to={`/movies/${movie.id}`}
                    image={movie.coverImg}
                    title={movie.title}
                    subtitle={`${movie.year} · ${movie.genre}`}
                  />
                </Carousel.Slide>
              ))}
            </PosterRow>
          )}
        </section>
      </Container>
    </>
  );
}
