import { profile } from "@/data/site";
import { Container } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col items-start justify-between gap-3 text-sm text-subtle sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Desenvolvido com Next.js e Tailwind CSS.</p>
      </Container>
    </footer>
  );
}
