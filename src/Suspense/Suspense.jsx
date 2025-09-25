import { createRoot } from 'react-dom/client';
import { Suspense } from 'react';
import Fruits from './Fruits';

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Fruits />
      </Suspense>
    </div>
  );
}

// createRoot(document.getElementById('root')).render(
//   <App />
// );

// import { createRoot } from 'react-dom/client';
// import { Suspense } from 'react';
// import Cars from './Cars';

// function App() {
//   return (
//     <div>
//       <Suspense fallback={<div>Loading...</div>}>
//         <Cars />
//       </Suspense>
//     </div>
//   );
// }

// createRoot(document.getElementById('root')).render(
//   <App />
// );
