import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Badge, Group, Skeleton, Text } from "@mantine/core";
import { Film, Star } from "lucide-react";
import classes from "./PosterCard.module.css";

interface PosterCardProps {
  to: string;
  title: string;
  image?: string | null;
  subtitle?: ReactNode;
  rating?: number;
  actions?: ReactNode;
}

export default function PosterCard({
  to,
  title,
  image,
  subtitle,
  rating,
  actions,
}: PosterCardProps) {
  return (
    <div>
      <Link to={to} className={classes.link}>
        <div className={classes.poster}>
          {image ? (
            <img src={image} alt={title} loading="lazy" />
          ) : (
            <Film size={40} />
          )}
          {rating ? (
            <Badge
              className={classes.rating}
              variant="filled"
              color="dark"
              leftSection={<Star size={12} fill="currentColor" />}
            >
              {rating.toFixed(1)}
            </Badge>
          ) : null}
        </div>
        <Text fw={600} size="sm" mt="xs" truncate>
          {title}
        </Text>
        {subtitle && (
          <Text size="xs" c="dimmed" truncate>
            {subtitle}
          </Text>
        )}
      </Link>
      {actions && (
        <Group gap="xs" mt="xs">
          {actions}
        </Group>
      )}
    </div>
  );
}

export function PosterCardSkeleton() {
  return (
    <div>
      <Skeleton className={classes.poster} />
      <Skeleton h={12} mt="xs" w="80%" />
      <Skeleton h={10} mt={6} w="40%" />
    </div>
  );
}
