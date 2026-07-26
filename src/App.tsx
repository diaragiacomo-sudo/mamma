/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Cast from './pages/Cast';
import Characters from './pages/Characters';
import Trivia from './pages/Trivia';
import Locations from './pages/Locations';
import Soundtrack from './pages/Soundtrack';
import Gallery from './pages/Gallery';
import Quiz from './pages/Quiz';
import Timeline from './pages/Timeline';
import News from './pages/News';
import Blog from './pages/Blog';
import Community from './pages/Community';
import Contact from './pages/Contact';

// Placeholder components for other routes
const Placeholder = ({ title }: { title: string }) => (
  <div className="container mx-auto px-4 py-16 text-center">
    <h2 className="text-3xl font-bold mb-4 text-[#c53030]">{title}</h2>
    <p className="text-gray-600">Pagina in costruzione. Torna a trovarci presto!</p>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="film" element={<Movies />} />
          <Route path="film/:id" element={<Movies />} />
          <Route path="cast" element={<Cast />} />
          <Route path="personaggi" element={<Characters />} />
          <Route path="curiosita" element={<Trivia />} />
          <Route path="location" element={<Locations />} />
          <Route path="colonna-sonora" element={<Soundtrack />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="timeline" element={<Timeline />} />
          <Route path="news" element={<News />} />
          <Route path="blog" element={<Blog />} />
          <Route path="community" element={<Community />} />
          <Route path="contatti" element={<Contact />} />
          <Route path="*" element={<Placeholder title="404 - Pagina non trovata" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
