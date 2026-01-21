import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SmoothScroll } from "@/app/components/SmoothScroll";
import { Navigation } from "@/app/components/Navigation";
import { Hero } from "@/app/components/Hero";
import { Philosophy } from "@/app/components/Philosophy";
import { BakerNote } from "@/app/components/BakerNote";
import { Menu } from "@/app/components/Menu";
import { Space } from "@/app/components/Space";
import { Footer } from "@/app/components/Footer";
import { ContentProvider } from "@/app/context/ContentContext";
import { AuthProvider } from "@/app/context/AuthContext";
import { LoginPage } from "@/app/pages/LoginPage";
import { AdminPage } from "@/app/pages/AdminPage";

// Texture Overlay Component
const TextureOverlay = () => (
  <div 
    className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] opacity-[0.03]"
    style={{
      backgroundImage: "url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyBAMAAADsEZWCAAAAGFBMVEUAAAA5OTkAAAAAAAAAAABMTExERERmZmZnUE87AAAACHRSTlMAMwAqzMzMzs74rQAAAAFiS0dEAIgFHUgAAAAJcEhZcwAACxMAAAsTAQCanBgAAAAHdElNRQfmBQUKBw0qR2O4AAAAB3RJTUUH5gUFCgcNKkdjuAAAADtJREFUOMtjYBgFwOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7CwGAPnAAwDUd7U2AAAAAElFTkSuQmCC')"
    }}
  />
);

const MainSite = () => {
  return (
    <SmoothScroll>
      <TextureOverlay />
      <Navigation />
      
      {/* Main Layout: Split Screen */}
      <div className="flex flex-col lg:flex-row min-h-screen w-full relative bg-white">
        
        {/* Left Panel: Hero (Sticky) */}
        <Hero />
        
        {/* Right Panel: Scrolling Content */}
        {/* Added lg:pr-24 to accommodate the fixed sidebar */}
        <div className="lg:w-1/2 w-full bg-white relative z-20 lg:pr-24">
          <Philosophy />
          <BakerNote />
          <Menu />
          <Space />
          <Footer />
        </div>
        
      </div>
    </SmoothScroll>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ContentProvider>
          <Routes>
            <Route path="/" element={<MainSite />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </ContentProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
