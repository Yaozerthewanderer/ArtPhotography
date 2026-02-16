import Marquee from "../_components/Marquee";
import { getShootingArt } from "../_lib/data-service";

export default async function Page() {
  // const paintings = await getPaintings();
  const paintings = await getShootingArt();
  return <Marquee data={paintings} />;
}
