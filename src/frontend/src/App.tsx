import Hero from './components/Hero';
import About from './components/About';
import MilestoneTracker from './components/MilestoneTracker';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import Admin from './components/Admin';
import { useInternetIdentity } from './hooks/useInternetIdentity';

function App() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();

  return (
    <div className="min-h-screen flex flex-col">
      <Hero />
      <main className="flex-1">
        <About />
        <MilestoneTracker />
        <CallToAction />
      </main>
      <Footer />
      {isAuthenticated && <Admin />}
    </div>
  );
}

export default App;
