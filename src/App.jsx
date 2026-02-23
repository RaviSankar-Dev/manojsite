import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';
import Home from './pages/Home';
import Upload from './pages/Upload';
import Booking from './pages/Booking';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';
import { AnimatePresence } from 'framer-motion';

function App() {
    return (
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <AnimatePresence mode="wait">
                <Routes>
                    {/* Main Website Routes */}
                    <Route path="/" element={<MainLayout />}>
                        <Route index element={<Home />} />
                        <Route path="upload" element={<Upload />} />
                        <Route path="booking" element={<Booking />} />
                        <Route path="services" element={<Services />} />
                        <Route path="pricing" element={<Pricing />} />
                        <Route path="auth" element={<Auth />} />
                    </Route>

                    {/* Admin Routes */}
                    <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<AdminDashboard />} />
                        <Route path="orders" element={<AdminDashboard />} />
                        <Route path="customers" element={<AdminDashboard />} />
                        <Route path="analytics" element={<AdminDashboard />} />
                        <Route path="settings" element={<AdminDashboard />} />
                    </Route>
                </Routes>
            </AnimatePresence>
        </Router>
    );
}

export default App;
