import React from 'react';
import { Disclosure, Transition } from '@headlessui/react';
import { FaChevronDown } from 'react-icons/fa';

const faqs = [
    {
        q: "How fast will my documents be printed?",
        a: "Standard prints are processed instantly. Large orders or specialized binding usually take 15-30 minutes. You'll receive a notification when it's ready."
    },
    {
        q: "Can I upload sensitive government documents?",
        a: "Yes. Our platform uses 256-bit encryption for all file transfers. Files are automatically purged from our servers once the order is marked as collected."
    },
    {
        q: "Do you offer student discounts?",
        a: "Absolutely! Just upload a photo of your student ID during the upload process to unlock significantly lower rates on all xerox and binding services."
    },
    {
        q: "How does the slot booking work?",
        a: "Booking a slot prioritizes your request. When you arrive at your scheduled time, you'll be served next, skipping any physical queue at the shop."
    }
];

const FAQAccordion = () => {
    return (
        <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
                <Disclosure key={i} as="div" className="card-premium !p-0 overflow-hidden">
                    {({ open }) => (
                        <>
                            <Disclosure.Button className="flex w-full justify-between items-center px-8 py-6 text-left focus:outline-none bg-white dark:bg-navy-900 group">
                                <span className="text-xl font-black text-gray-900 dark:text-white transition-colors group-hover:text-primary-500">
                                    {faq.q}
                                </span>
                                <FaChevronDown
                                    className={`${open ? 'rotate-180 transform' : ''} text-primary-500 transition-transform duration-300`}
                                />
                            </Disclosure.Button>
                            <Transition
                                enter="transition duration-100 ease-out"
                                enterFrom="transform scale-95 opacity-0"
                                enterTo="transform scale-100 opacity-100"
                                leave="transition duration-75 ease-out"
                                leaveFrom="transform scale-100 opacity-100"
                                leaveTo="transform scale-95 opacity-0"
                            >
                                <Disclosure.Panel className="px-8 pb-6 text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                                    {faq.a}
                                </Disclosure.Panel>
                            </Transition>
                        </>
                    )}
                </Disclosure>
            ))}
        </div>
    );
};

export default FAQAccordion;
