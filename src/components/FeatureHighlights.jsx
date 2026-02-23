import React from 'react';
import { motion } from 'framer-motion';
import { FaBolt, FaLock, FaCloud, FaMobileAlt, FaChartBar, FaRegHourglass } from 'react-icons/fa';

const features = [
    {
        title: "Instant Processing",
        desc: "Our high-speed servers and optimized queues ensure your documents are ready in record time.",
        icon: <FaBolt />,
        color: "from-amber-400 to-orange-600"
    },
    {
        title: "Secure Cloud Storage",
        desc: "Your data is encrypted end-to-end. We automatically delete files after collection.",
        icon: <FaLock />,
        color: "from-emerald-400 to-teal-600"
    },
    {
        title: "Multi-Format Support",
        desc: "Upload PDFs, Docs, Images, or Zips. Our system detects page counts automatically.",
        icon: <FaCloud />,
        color: "from-blue-400 to-indigo-600"
    },
    {
        title: "Mobile-First UX",
        desc: "Order from your phone while walking to the shop. Smooth, intuitive interface.",
        icon: <FaMobileAlt />,
        color: "from-purple-400 to-pink-600"
    },
    {
        title: "Live Status Sync",
        desc: "Track your order timeline in real-time. Know exactly when to pick up.",
        icon: <FaChartBar />,
        color: "from-rose-400 to-red-600"
    },
    {
        title: "Queue Skip",
        desc: "Book a slot for online form assistance and skip the physical waiting line.",
        icon: <FaRegHourglass />,
        color: "from-cyan-400 to-blue-600"
    }
];

const FeatureHighlights = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ y: -10 }}
                    className="group relative h-full"
                >
                    <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 blur-2xl transition-opacity duration-500 rounded-[2rem] -z-10" />
                    <div className="card-premium h-full group-hover:border-primary-500/30 transition-all">
                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} text-white flex items-center justify-center text-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                            {f.icon}
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">{f.title}</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                            {f.desc}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

export default FeatureHighlights;
