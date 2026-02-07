
import React, { useState, useEffect } from 'react';
import { ViewType, SiteConfig, PortfolioItem, BlogPost } from './types';
import { INITIAL_SITE_CONFIG, INITIAL_PORTFOLIO, INITIAL_BLOGS } from './constants';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Sponsorship from './components/Sponsorship';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('home');
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(INITIAL_SITE_CONFIG);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(INITIAL_PORTFOLIO);
  const [blogs, setBlogs] = useState<BlogPost[]>(INITIAL_BLOGS);

  useEffect(() => {
    const savedConfig = localStorage.getItem('kbm_config');
    const savedPortfolio = localStorage.getItem('kbm_portfolio');
    const savedBlogs = localStorage.getItem('kbm_blogs');

    if (savedConfig) setSiteConfig(JSON.parse(savedConfig));
    if (savedPortfolio) setPortfolio(JSON.parse(savedPortfolio));
    if (savedBlogs) setBlogs(JSON.parse(savedBlogs));
  }, []);

  const saveToLocalStorage = (config: SiteConfig, port: PortfolioItem[], b: BlogPost[]) => {
    localStorage.setItem('kbm_config', JSON.stringify(config));
    localStorage.setItem('kbm_portfolio', JSON.stringify(port));
    localStorage.setItem('kbm_blogs', JSON.stringify(b));
  };

  const updateConfig = (newConfig: SiteConfig) => {
    setSiteConfig(newConfig);
    saveToLocalStorage(newConfig, portfolio, blogs);
  };

  if (view === 'admin') {
    return (
      <AdminDashboard 
        config={siteConfig} 
        onUpdateConfig={updateConfig}
        portfolio={portfolio}
        onUpdatePortfolio={(p) => {setPortfolio(p); saveToLocalStorage(siteConfig, p, blogs);}}
        blogs={blogs}
        onUpdateBlogs={(b) => {setBlogs(b); saveToLocalStorage(siteConfig, portfolio, b);}}
        onClose={() => setView('home')} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar onAdminClick={() => setView('admin')} siteName={siteConfig.siteName} />
      
      <main>
        <section id="home">
          <Hero 
            title={siteConfig.heroTitle} 
            subtitle={siteConfig.heroSubtitle} 
          />
        </section>
        
        <section id="values">
          <Services />
        </section>

        <section id="about">
          <About content={siteConfig.aboutText} />
        </section>
        
        <section id="ministry" className="bg-white">
          <Portfolio items={portfolio} />
        </section>
        
        <section id="sponsorship">
          <Sponsorship bankAccount={siteConfig.bankAccount} />
        </section>
        
        <section id="blog" className="bg-stone-50">
          <Blog posts={blogs} />
        </section>
        
        <section id="contact">
          <Contact email={siteConfig.contactEmail} phone={siteConfig.contactPhone} />
        </section>
      </main>
      
      <Footer siteName={siteConfig.siteName} />
    </div>
  );
};

export default App;
