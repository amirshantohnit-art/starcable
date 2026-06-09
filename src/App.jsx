import { motion } from "motion/react";
function App() {
  return (
    <>
      <button class="btn">Button</button>
      <motion.ul animate={{ rotate: 360 }} />
    </>
  );
}

export default App;
