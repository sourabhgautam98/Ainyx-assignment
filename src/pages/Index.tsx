import { TopBar } from '@/components/TopBar';
import { LeftRail } from '@/components/LeftRail';
import { ApplicationPanel } from '@/components/ApplicationPanel';
import { FlowCanvas } from '@/components/FlowCanvas';

const Index = () => {
  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <TopBar />
      <div className="flex-1 flex overflow-hidden">
        <LeftRail />
        <ApplicationPanel />
        <FlowCanvas />
      </div>
    </div>
  );
};

export default Index;
