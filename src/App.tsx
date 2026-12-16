import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import FeatureDetailPage from './pages/FeatureDetailPage';
import WhyRyePage from './pages/WhyRyePage';
import SwitchingPage from './pages/SwitchingPage';
import CustomersPage from './pages/CustomersPage';
import ResourcesPage from './pages/ResourcesPage';
import DemoPage from './pages/DemoPage.tsx';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="features" element={<FeaturesPage />} />
        <Route path="features/:slug" element={<FeatureDetailPage />} />
        <Route path="why-rye" element={<WhyRyePage />} />
        <Route path="switching" element={<SwitchingPage />} />
        <Route path="customers" element={<CustomersPage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="demo" element={<DemoPage />} />
        {/* Your existing Legal / Privacy Policy / EULA routes go here too. */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
