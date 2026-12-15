import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Container,
  Image,
  NumberInput,
  Paper,
  Select,
  Stack,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { GENRES } from "../../config/constants";
import { movieSchema, type MovieFormValues } from "../../validation/movie";

interface MovieFormProps {
  heading: string;
  submitLabel: string;
  defaultValues?: MovieFormValues;
  onSubmit: (values: MovieFormValues) => Promise<void>;
}

export default function MovieForm({
  heading,
  submitLabel,
  defaultValues,
  onSubmit,
}: MovieFormProps) {
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<MovieFormValues>({
    resolver: zodResolver(movieSchema),
    defaultValues,
  });

  const coverImg = watch("coverImg");
  const hasPreview = movieSchema.shape.coverImg.safeParse(coverImg).success;

  return (
    <Container size="xs" py="xl">
      <Paper p="xl" radius="lg" withBorder>
        <Title order={2} mb="lg">
          {heading}
        </Title>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Stack>
            <TextInput
              label="Title"
              withAsterisk
              {...register("title")}
              error={errors.title?.message}
            />
            <TextInput
              label="Director"
              withAsterisk
              {...register("artist")}
              error={errors.artist?.message}
            />
            <Controller
              name="year"
              control={control}
              render={({ field }) => (
                <NumberInput
                  label="Year"
                  withAsterisk
                  allowDecimal={false}
                  allowNegative={false}
                  name={field.name}
                  ref={field.ref}
                  value={field.value ?? ""}
                  onChange={(value) =>
                    field.onChange(typeof value === "number" ? value : undefined)
                  }
                  onBlur={field.onBlur}
                  error={errors.year?.message}
                />
              )}
            />
            <Controller
              name="genre"
              control={control}
              render={({ field }) => (
                <Select
                  label="Genre"
                  withAsterisk
                  placeholder="Pick a genre"
                  data={[...GENRES]}
                  name={field.name}
                  ref={field.ref}
                  value={field.value ?? null}
                  onChange={(value) => field.onChange(value ?? undefined)}
                  onBlur={field.onBlur}
                  error={errors.genre?.message}
                />
              )}
            />
            <Textarea
              label="Overview"
              placeholder="A short description of the movie"
              autosize
              minRows={3}
              maxRows={6}
              {...register("overview")}
              error={errors.overview?.message}
            />
            <TextInput
              label="Cover image URL"
              type="url"
              withAsterisk
              {...register("coverImg")}
              error={errors.coverImg?.message}
            />
            {hasPreview && (
              <Image
                src={coverImg}
                alt="Cover preview"
                h={220}
                w="auto"
                fit="contain"
                radius="md"
              />
            )}
            <Button type="submit" size="md" mt="sm" loading={isSubmitting}>
              {submitLabel}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
}
