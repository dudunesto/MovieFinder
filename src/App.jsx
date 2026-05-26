import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import Home from './pages/Home.jsx';
import SearchResults from './pages/SearchResults.jsx';
import MovieDetail from './pages/MovieDetail.jsx';
import MyLibrary from './pages/MyLibrary.jsx';
import ActorProfile from './pages/ActorProfile.jsx';
import NotFound from './pages/NotFound.jsx';
import { LibraryProvider } from './context/LibraryContext.jsx';

export default function App() {
  return (
    <LibraryProvider>
      <div className="app-layout">
        <Header />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/buscar" element={<SearchResults />} />
            <Route path="/pelicula/:id" element={<MovieDetail />} />
            <Route path="/actor/:id" element={<ActorProfile />} />
            <Route path="/biblioteca" element={<MyLibrary />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </LibraryProvider>
  );
}
