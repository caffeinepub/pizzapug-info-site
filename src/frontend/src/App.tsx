import Hero from './components/Hero';
import About from './components/About';
import MilestoneTracker from './components/MilestoneTracker';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero />
      <main className="flex-1">
        <About />
        <MilestoneTracker />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

export default App;
