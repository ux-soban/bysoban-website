import { useEffect, useState } from "react";
import { ReviewsFlyBy } from "./reviews/ReviewsFlyBy";
import { ReviewsSpotlight } from "./reviews/ReviewsSpotlight";
import { ReviewsStack } from "./reviews/ReviewsStack";

/** Draft only: the preview's switch picks one of three designs. */
const versions: Record<string, () => JSX.Element> = { "1": ReviewsSpotlight, "2": ReviewsStack, "3": ReviewsFlyBy };

export function ReviewsSection() {
  const [version, setVersion] = useState("1");
  useEffect(() => {
    const pick = (e: Event) => setVersion((e as CustomEvent<string>).detail);
    addEventListener("reviews-version", pick);
    return () => removeEventListener("reviews-version", pick);
  }, []);
  const Reviews = versions[version];
  return <Reviews />;
}
