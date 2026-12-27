import { Container, Button } from "../components/site/ui";

export function NotFoundPage() {
  return (
    <Container className="flex min-h-screen flex-col justify-center py-32">
      <p aria-hidden="true" className="title text-[clamp(8rem,32vw,28rem)] leading-none text-brand">404</p>
      <h1 className="title mt-4 text-[clamp(1.8rem,4vw,3.4rem)] text-white">This page doesn’t exist</h1>
      <p className="mb-9 mt-5 text-lg text-soft">It may have moved. You can head home or look through my work.</p>
      <div className="flex flex-wrap gap-3">
        <Button to="/">Go home</Button>
        <Button to="/portfolio" look="quiet">See my portfolio</Button>
      </div>
    </Container>
  );
}
