import { createRoot } from 'react-dom/client';
import styles from './Button.module.css';

function App() {
  return (
    <div>
      <button className={styles.mybutton}>
        My Button
      </button>
    </div>
  );
}

// createRoot(document.getElementById('root')).render(
//   <App />
// );

// .mybutton {
//   padding: 10px 20px;
//   border: none;
//   border-radius: 4px;
//   cursor: pointer;
// }

// .primary {
//   background-color: #007bff;
//   color: white;
// }

// .secondary {
//   background-color: #6c757d;
//   color: white;
// }



