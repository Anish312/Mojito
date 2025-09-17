import gsap from 'gsap';
import './App.css';
import { ScrollTrigger, SplitText } from 'gsap/all';
import Navbar from './components/navbar/Navbar';
import Banner from './components/banner/Banner';
import Space from './components/Space';
gsap.registerPlugin(ScrollTrigger, SplitText);
function App() {
  return (
    <div className="app">
      <Navbar/>
      <Banner/>
      <Space/>

    </div>
  );
}

export default App;
