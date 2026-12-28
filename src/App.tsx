import { AboutAndStack } from './components/AboutAndStack';
import { Articles } from './components/Articles';
import { BlogSection } from './components/BlogSection';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { QuotesSection } from './components/QuotesSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#08142b] text-[#f0f6ff]">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Articles />
        <BlogSection />
        <AboutAndStack />
        <QuotesSection />
      </main>
      <ContactFooter />
    </div>
  );
}
