import { LanguageProvider } from './i18n/LanguageContext';
import { Layout } from './components/Layout';
import { Hero } from './components/Hero';
import { Dossier } from './components/Dossier';
import { Timeline } from './components/Timeline';
import { Arsenal } from './components/Arsenal';
import { Footer } from './components/Footer';

function App() {
  return (
    <LanguageProvider>
      <Layout>
        <Hero />
        <Dossier />
        <Timeline />
        <Arsenal />
        <Footer />
      </Layout>
    </LanguageProvider>
  );
}

export default App;
