import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Studio } from './pages/Studio';
import { ModulesPage } from './pages/Modules';
import { ShortsPage } from './pages/Shorts';
import { LaunchPad } from './pages/LaunchPad';
import { ExportPage } from './pages/Export';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Studio />} />
          <Route path="/modules" element={<ModulesPage />} />
          <Route path="/shorts" element={<ShortsPage />} />
          <Route path="/launchpad" element={<LaunchPad />} />
          <Route path="/export" element={<ExportPage />} />
          <Route path="*" element={<Studio />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
