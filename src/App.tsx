import { MotionConfig } from 'framer-motion';
import { PresentationProvider } from './state/PresentationContext';
import { PresentationShell } from './components/PresentationShell';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PresentationProvider>
        <PresentationShell />
      </PresentationProvider>
    </MotionConfig>
  );
}
