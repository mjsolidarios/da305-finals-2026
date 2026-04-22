import { BackgroundGrid } from './components/BackgroundGrid';
import { Hero } from './components/Hero';
import { ProjectOverview } from './components/ProjectOverview';
import { SoftwareStack } from './components/SoftwareStack';
import { WorkflowCards } from './components/WorkflowCards';
import { SpecSheet } from './components/SpecSheet';
import { Deliverables } from './components/Deliverables';
import { ProcessRequirements } from './components/ProcessRequirements';
import { TeamWorkflow } from './components/TeamWorkflow';
import { ProTips } from './components/ProTips';
import { Inspiration } from './components/Inspiration';
import { BenchmarkGallery } from './components/BenchmarkGallery';
import { ProjectPolicies } from './components/ProjectPolicies';
import { InteractiveRubric } from './components/InteractiveRubric';
import { Faq } from './components/Faq';
import { SubmissionGuide } from './components/SubmissionGuide';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="app-container">
      <BackgroundGrid />
      
      <main>
        <Hero />
        <ProjectOverview />
        
        <div style={{ background: 'linear-gradient(to bottom, transparent, rgba(0,255,133,0.02), transparent)' }}>
          <SoftwareStack />
        </div>
        
        <WorkflowCards />
        
        <SpecSheet />
        <Deliverables />
        <ProcessRequirements />
        <TeamWorkflow />
        <ProjectPolicies />
        
        <ProTips />

        <Inspiration />
        <BenchmarkGallery />
        
        <InteractiveRubric />
        <Faq />
        <SubmissionGuide />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
