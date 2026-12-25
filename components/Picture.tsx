import Image from "next/image";
import { pictures, type PictureId } from "@/lib/content";

type Props = {
  id: PictureId;
  sizes: string;
  decorative?: boolean;
  first?: boolean;
  style?: React.CSSProperties;
};

/**
 * Pictures load at once, never on scroll: lazy ones are left blank when the
 * page is printed or captured whole.
 */
export default function Picture({ id, sizes, decorative, first, style }: Props) {
  const p = pictures[id];
  return (
    <Image
      src={p.src}
      width={p.width}
      height={p.height}
      alt={decorative ? "" : p.alt}
      sizes={sizes}
      loading="eager"
      fetchPriority={first ? "high" : undefined}
      style={style}
    />
  );
}

/**
 * One value per picture on the home page, so each piece and the screen it joins
 * share one file. On a phone a wide screen is shown cropped, so it asks for
 * more than the box is wide.
 */
export const homeSizes = (id: PictureId) =>
  pictures[id].phone
    ? "(max-width: 760px) 190px, 24vw"
    : "(max-width: 760px) 340px, 60vw";
