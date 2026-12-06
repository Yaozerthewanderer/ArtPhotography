import Marquee from "../_components/Marquee";
import { getShootingArt } from "../_lib/data-service";

export default async function Page() {
  const paintings = await getShootingArt();

  return (
    <div className="relative w-full h-[65vh] min-h-[350px] xl:contents">
      <Marquee data={paintings} />
    </div>
  );
}
