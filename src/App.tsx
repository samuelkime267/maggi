import ReactLenis from "lenis/react";
import {
  Hero,
  Navbar,
  Products,
  WhyMaggi,
  Recipes,
  Footer,
} from "./components";

function App() {
  return (
    <>
      <ReactLenis root />
      <main className="grid grid-cols-1 gap-8 relative">
        <Navbar />
        <Hero />
        <WhyMaggi />
        <Products />
        <Recipes />
        <Footer />
      </main>
    </>
  );
}

export default App;
