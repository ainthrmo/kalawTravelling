import TrendingSection from "../components/TrendingSection.jsx";
import { trendingDestinations } from "../data/trendingDestinations.js";

export default function HomePage() {
  return <TrendingSection items={trendingDestinations} />;
}
