import ServiceCardOne from "../assets/serviceimg1.svg"
import ServiceCardTwo from "../assets/serviceimg2.svg"
import ServiceCardTree from "../assets/serviceimg3.svg"
import Star from "../assets/Star.svg"

export const whoWeAreData = [
    {
        id: 1,
        text: "OverSea Solutions is a leading web design and software development company with a big pool of software developers accessible for dedicated,fixed- cost projects."
    },
    {
        id: 2,
        text: "We provide only high quality services with an individual approach to each project. Projects created by us work and bring pleasant benefits to your business."
    },
    {
        id: 3,
        text: "We consult, design, and implement proactive web, mobile, and custom software solutions that drive innovation and generate digital success!"
    }
]

export const servicesData = [
    {
        icon: ServiceCardOne,
        title: 'UI/UX Design',
        items: [
            'Website UI/UX design',
            'UI/UX Design Wireframe',
            'Logo Design',
            'Email-Templates Design',
            'Web-App UI/UX design',
            'App UI/UX Design Prototype',
        ],
    },
    {
        icon: ServiceCardTwo,
        title: 'Development',
        items: [
            'Custom Website Development',
            'e-Commerce Development',
            'CRM Development',
            'CMS Development',
            'Website App Development',
            'SaaS based App Development',
        ],
    },
    {
        icon: ServiceCardTree,
        title: 'SEO Optimization',
        items: [
            'Keyword Research & Strategy',
            'Link Building',
            'Technical SEO',
            'Local SEO',
            'On-page SEO',
            'Off-page SEO',
        ],
    },
];

export const testimonials = [
    {
        name: 'Jane Brown',
        image: '/images/avatar1.jpg',
        text: 'Their team showed a very high standard of work in a much faster time, than I expected. High level of professionalism.',
        stars: Star,
        mount: 5
    },
    {
        name: 'Tom Plats',
        image: '/images/avatar2.jpg',
        text: 'Very fast delivery. Very satisfied with your work. I will definitely work with you in the future. Thank you.',
        stars: 4,
    },
    {
        name: 'Tom Plats',
        image: '/images/avatar2.jpg',
        text: 'Very fast delivery. Very satisfied with your work. I will definitely work with you in the future. Thank you.',
        stars: 3,
    },
    {
        name: 'Tom Plats',
        image: '/images/avatar2.jpg',
        text: 'Very fast delivery. Very satisfied with your work. I will definitely work with you in the future. Thank you.',
        stars: 2,
    },
];