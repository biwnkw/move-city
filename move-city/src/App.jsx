import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Impact from "./components/Impact";
import Stories from "./components/Stories";
import Regions from "./components/Regions";
import Help from "./components/Help";
import Testimonials from "./components/Testimonials";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import Modal from "./components/Modal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeStoryKey, setActiveStoryKey] = useState(null);

  const openModal = (storyKey) => {
    setActiveStoryKey(storyKey);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setActiveStoryKey(null);
  };

  return (
    <div className="main-wrapper">
      <Header />
      <main>
        <Hero />
        <About />
        <Impact />
        <Stories openModal={openModal} />
        <Regions />
        <Help />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        storyKey={activeStoryKey}
      />
    </div>
  );
}

export default App;

