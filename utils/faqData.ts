type FAQItem = {
    id: string;
    question: string;
    answer: string;
    category: 'booking' | 'payment' | 'tickets' | 'account' | 'refunds';
};

export const faqData: FAQItem[] = [
    {
        id: '1',
        question: "How do I book a metro ticket?",
        answer: "Select your start and destination stations, choose ticket type if option available, select number of tickets you want and proceed to payment. The app will automatically find the best route across multiple metro lines if needed.",
        category: 'booking'
    },
    {
        id: '2',
        question: "What if my journey requires multiple metro lines?",
        answer: "Our system automatically calculates routes across different metro providers. You'll receive separate QR tickets for each provider required for your journey.",
        category: 'tickets'
    },
    {
        id: '3',
        question: "How do return journey tickets work?",
        answer: "Some metro providers offer return tickets at discounted rates. When available, you'll see the option during booking. Return tickets are valid for the same day unless otherwise specified.",
        category: 'booking'
    },
    {
        id: '4',
        question: "Why do I get multiple QR codes for one journey?",
        answer: "Each QR code corresponds to a different metro provider in your journey. Present the correct QR code when switching lines. The app organizes them in journey order.",
        category: 'tickets'
    },
    {
        id: '5',
        question: "Can I use tickets offline?",
        answer: "Yes! Once booked, tickets are available offline under 'My Tickets'. Ensure you download them before losing connectivity.",
        category: 'tickets'
    },
    {
        id: '6',
        question: "What payment methods are accepted?",
        answer: "We accept UPI, credit/debit cards, net banking, and popular mobile wallets. Some metro providers may offer additional payment options.",
        category: 'payment'
    },
    {
        id: '7',
        question: "How do I cancel a ticket?",
        answer: "Go to 'My Bookings' and select the ticket. Cancellation policies vary by provider - some allow free cancellation up to 1 hour before travel, others may charge a fee.",
        category: 'refunds'
    },
    {
        id: '8',
        question: "What if I have issues with a generated ticket?",
        answer: "Use the 'Report Issue' feature in the ticket details. Our support team will assist you and arrange alternatives if needed.",
        category: 'account'
    },
    {
        id: '9',
        question: "How do recent journeys work?",
        answer: "The app remembers your frequent routes for quick booking. Tap any recent journey to book the same route again with updated availability.",
        category: 'booking'
    },
    {
        id: '10',
        question: "When will you add Delhi/Bengaluru metro?",
        answer: "We're expanding! Delhi Metro integration is coming next month, followed by Bengaluru. Check our announcements for updates.",
        category: 'booking'
    }
];