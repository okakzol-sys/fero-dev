import Home from "@/components/Home";
import { language } from "@/lib/server";
export default async function Page() {
  return <Home initial={await language()} />;
}
