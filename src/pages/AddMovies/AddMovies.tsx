import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import MovieForm from "../../components/MovieForm/MovieForm";
import { useCreateMovie } from "../../services/queries";
import type { MovieFormValues } from "../../validation/movie";

export default function AddMovies() {
  const navigate = useNavigate();
  const createMovie = useCreateMovie();

  const handleSubmit = async (values: MovieFormValues) => {
    try {
      await createMovie.mutateAsync(values);
      toast.success(`"${values.title}" added`);
      navigate("/movies");
    } catch {
      toast.error("Could not add the movie");
    }
  };

  return (
    <>
      <title>Add movie · MovieMania</title>
      <MovieForm heading="Add new movie" submitLabel="Add movie" onSubmit={handleSubmit} />
    </>
  );
}
