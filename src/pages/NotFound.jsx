import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import Container from "../components/Container";
import Button from "../components/Button";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" canonical="https://www.shreeshyamconstruction.in/404" />
      <section className="flex min-h-[70vh] items-center bg-surface py-24">
        <Container className="flex flex-col items-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white">
            <Compass className="h-8 w-8" aria-hidden="true" />
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold text-primary">404</h1>
          <p className="mt-3 max-w-md text-ink/60">
            This page has moved or never existed. Let's get you back on plan.
          </p>
          <Button as={Link} to="/" variant="solid" className="mt-8">
            Back to Home
          </Button>
        </Container>
      </section>
    </>
  );
}
