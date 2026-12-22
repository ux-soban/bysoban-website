import { Button } from "../components/site/ui";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-[5rem] font-extrabold leading-none text-brand">404</p>
      <h1 className="mt-4 text-2xl font-bold text-white">This page doesn’t exist</h1>
      <p className="mb-8 mt-3 text-soft">It may have moved. You can head home or look through my work.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button to="/">Go home</Button>
        <Button to="/work" variant="outline">See my work</Button>
      </div>
    </div>
  );
}
