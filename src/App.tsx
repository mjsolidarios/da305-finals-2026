import { BackgroundGrid } from './components/BackgroundGrid';
import { Hero } from './components/Hero';
import { SoftwareStack } from './components/SoftwareStack';
import { WorkflowCards } from './components/WorkflowCards';
import { SpecSheet } from './components/SpecSheet';
import { ProTips } from './components/ProTips';
import { Inspiration } from './components/Inspiration';
import { InteractiveRubric } from './components/InteractiveRubric';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <BackgroundGrid />
      
      <main>
        <Hero />
        
        <div style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,255,133,0.02), transparent)' }}>
          <SoftwareStack />
        </div>
        
        <WorkflowCards />
        
        <SpecSheet />
        
        <ProTips />

        <Inspiration />
        
        <InteractiveRubric />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
