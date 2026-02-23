export const services = [
    {
        id: 1,
        title: "Government Exam Applications",
        description: "Assistance with filling out and submitting government job and exam forms.",
        icon: "ClipboardCheck",
        category: "Online Services"
    },
    {
        id: 2,
        title: "Semester Results",
        description: "Quickly check and print your university semester results.",
        icon: "GraduationCap",
        category: "Education"
    },
    {
        id: 3,
        title: "Hall Ticket Downloads",
        description: "Download and high-quality printing of exam hall tickets.",
        icon: "Ticket",
        category: "Education"
    },
    {
        id: 4,
        title: "Lamination",
        description: "Protect your important documents with premium quality lamination.",
        icon: "Layers",
        category: "Offline Services"
    },
    {
        id: 5,
        title: "Spiral Binding",
        description: "Professional spiral binding for projects, reports, and books.",
        icon: "BookOpen",
        category: "Offline Services"
    },
    {
        id: 6,
        title: "Online Form Assistance",
        description: "Expert help for all types of online registration and form filling.",
        icon: "MousePointerClick",
        category: "Online Services"
    }
];

export const pricingData = [
    { item: "Black & White Xerox", price: "₹2 / page", detail: "Single Side" },
    { item: "Color Print", price: "₹10 / page", detail: "High Quality" },
    { item: "Lamination (A4)", price: "₹25", detail: "Per Document" },
    { item: "Spiral Binding", price: "₹40 - ₹100", detail: "Based on thickness" },
    { item: "ID Card Print", price: "₹50", detail: "PVC Card" },
    { item: "Scanning", price: "₹5 / page", detail: "To Email/WhatsApp" }
];

export const mockOrders = [
    { id: "ORD001", customer: "Rahul Kumar", service: "Xerox (50 pages)", status: "Pending", date: "2024-03-20", amount: "₹100" },
    { id: "ORD002", customer: "Priya Singh", service: "Spiral Binding", status: "Completed", date: "2024-03-19", amount: "₹80" },
    { id: "ORD003", customer: "Amit Patel", service: "Lamination", status: "In Progress", date: "2024-03-20", amount: "₹50" },
    { id: "ORD004", customer: "Sneha Reddy", service: "Color Print (10 pages)", status: "Pending", date: "2024-03-20", amount: "₹100" }
];

export const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"
];
