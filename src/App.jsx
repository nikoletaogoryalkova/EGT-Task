import Footer from './components/footer/Footer';
import Header from './components/header/Header';
import Hero from './components/Hero/Hero';
import Info from './components/info/Info';
import Products from './components/products/Products';
import Solution from './components/solution/Solution';

import styles from './App.module.scss';

function App() {

  return (
    <div className={styles.app}>
      <Header />
      <Hero />
      <Info />
      <Products />
      <Solution />
      <Footer />
    </div>
  )
}

export default App
