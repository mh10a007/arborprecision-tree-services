import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import App from './App.tsx';
import { ServiceDetailPage } from './pages/ServiceDetailPage.tsx';
import { StickyCall } from './components/StickyCall.tsx';
import './index.css';

function Layout() {
  return (
    <>
      <Outlet />
      <StickyCall />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<App />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
