import { MotionConfig } from 'framer-motion';
import type { ReactElement } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from '@/app/router';

export function App(): ReactElement {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  );
}

export default App;
