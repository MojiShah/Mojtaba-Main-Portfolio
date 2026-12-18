import { Link } from "@/i18n/navigation";

export function Logo() {
  return (
    <Link href="/" aria-label="Moji Portfolio" 
        className="inline-flex items-baseline font-sans text-3xl font-bold tracking-tight
        focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring" dir="ltr"
    >
      <span className="text-foreground">moji</span>
      <span className="text-primary">.</span>
    </Link>
  );
}
