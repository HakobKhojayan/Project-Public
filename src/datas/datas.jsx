import ServiceCardOne from "../assets/serviceimg1.svg"
import ServiceCardTwo from "../assets/serviceimg2.svg"
import ServiceCardTree from "../assets/serviceimg3.svg"
import ProfilPhoto from "../assets/profilPhoto.svg"
import ProfilPhotoTwo from "../assets/profilPhoto2.svg"
import WhyUSIconOne from "../assets/WhyUSIcon1.svg"
import WhyUSIconTwo from "../assets/WhyUSIcon2.svg"
import WhyUSIconTree from "../assets/WhyUSIcon3.svg"
import WhyUSIconFour from "../assets/WhyUSIcon4.svg"
import Address from "../assets/iconLocation.svg"
import Message from "../assets/iconMessage.svg"
import Phone from "../assets/iconPhonene.svg"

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
        name: 'JANE BROWN',
        image: ProfilPhoto,
        text: 'Their team showed a very high standard of work in a much faster time, than I expected. High level of professionalism.',
        stars: 5
    },
    {
        name: 'JANE BROWN',
        image: ProfilPhotoTwo,
        text: '"Very fast delivery. Very satisfied with your work. I will definitely work with you in the future. Thank you."',
        stars: 4,
    },
    {
        name: 'JANE BROWN',
        image: ProfilPhoto,
        text: 'Their team showed a very high standard of work in a much faster time, than I expected. High level of professionalism.',
        stars: 3,
    },
    {
        name: 'JANE BROWN',
        image: ProfilPhotoTwo,
        text: 'Very fast delivery. Very satisfied with your work. I will definitely work with you in the future. Thank you.',
        stars: 2,
    },
];

export const whyUSData = [
    {
        icon: WhyUSIconOne,
        title: "Best in Development of Digital Products",
    },
    {
        icon: WhyUSIconTwo,
        title: "Fast turnaround and Quality Coding",
    },
    {
        icon: WhyUSIconTree,
        title: "Modern & Minimalistic Design Solutions",
    },
    {
        icon: WhyUSIconFour,
        title: "24/7 Online support & Communication",
    },
];

export const contacts = [
    {
        id: 1,
        title: "Address",
        value: "54 Tumanyan St, Yerevan",
        href: "https://www.google.com/maps/place/54+Tumanyan+St,+Yerevan",
        icon: Address,
    },
    {
        id: 2,
        title: "E-mail",
        value: "khojayan90@gmail.com",
        href: "mailto:khojayan90@gmail.com",
        icon: Message,
    },
    {
        id: 3,
        title: "Phone",
        value: "+37455066562",
        href: "tel:+37455066562",
        icon: Phone,
    },
];

export const inputs = [
    {
        name: "phone",
        type: "tel",
        placeholder: "Phone"
    },
    {
        name: "reply_to",
        type: "email",
        placeholder: "E-mail"
    },
    {
        name: "message",
        type: "text",
        placeholder: "Message"
    },
];

export const footerMenu = [
    {
        id: 1,
        to: "Home",
        li: "Home"
    },
    {
        id: 2,
        to: "About",
        li: "About Us"
    },
    {
        id: 3,
        to: "Services",
        li: "Our Services"
    },
    {
        id: 4,
        to: "Testimonials",
        li: "Testimonials"
    },

    {
        id: 5,
        to: "Why Us",
        li: "Why Us"
    },
    {
        id: 6,
        to: "Contact Us",
        li: "Contact Us"
    },
]