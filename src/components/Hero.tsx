import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-r from-primary to-blue-800 text-white">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative container mx-auto px-4 py-20 lg:py-32">
        <div className="grid lg:grid-cols gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Welcome to East Conference Lay Organization
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100">
              Part of the 11th Episcopal District of the AME Church. Building stronger communities through faith, fellowship, and service as we grow together in our spiritual journey.
            </p>
            {/*<div className="flex flex-col sm:flex-row gap-4">*/}
            {/*  <Button size="lg" variant="secondary" className="text-lg px-8 py-4">*/}
            {/*    Join Our Community*/}
            {/*  </Button>*/}
            {/*  <Button size="lg" variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-primary">*/}
            {/*    Learn More*/}
            {/*  </Button>*/}
            {/*</div>*/}
          </div>
          {/*<div className="relative">*/}
          {/*  <ImageWithFallback*/}
          {/*    src="public/lay-logo_4.png"*/}
          {/*    alt="Church community gathering"*/}
          {/*    className="rounded-lg shadow-2xl"*/}
          {/*  />*/}
          {/*</div>*/}
        </div>
      </div>
    </section>
  );
}