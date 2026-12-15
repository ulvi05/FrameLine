import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import MovieForm from "../../components/MovieForm/MovieForm";
import { ErrorState, PageLoader } from "../../components/Feedback/Feedback";
import { useMovie, useUpdateMovie } from "../../services/queries";
import type { MovieFormValues } from "../../validation/movie";

export default function EditMovies() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { data: movie, isPending, isError, refetch } = useMovie(id);
  const updateMovie = useUpdateMovie(id);

  if (isPending) return <PageLoader />;
  if (isError) return <ErrorState onRetry={() => refetch()} />;

  const handleSubmit = async (values: MovieFormValues) => {
    try {
      await updateMovie.mutateAsync(values);
      toast.success("Movie updated");
      navigate(`/movies/${id}`);
    } catch {
      toast.error("Could not update the movie");
    }
  };

  const { title, artist, year, genre, coverImg, overview = "" } = movie;

  return (
    <>
      <title>{`Edit ${title} · Frameline`}</title>
      <MovieForm
        key={movie.id}
        heading="Edit movie"
        submitLabel="Save changes"
        defaultValues={{ title, artist, year, genre, coverImg, overview }}
        onSubmit={handleSubmit}
      />
    </>
  );
}
