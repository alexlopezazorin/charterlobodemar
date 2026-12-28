'use client';

import { useRef, useState, useEffect } from 'react';
import { whatsappUrl, whatsappUrlEn } from '@/lib/contact';

type Review = {
    name: string;
    date: string;
    dateEn: string;
    text: string;
    textEn: string;
    photo?: string;
    source?: 'Google' | 'Click&Boat' | 'Google y Click&Boat';
    rating?: number;
};

const reviews: Review[] = [
    {
        name: "Manuel Navarro",
        date: "septiembre de 2026",
        dateEn: "September 2026",
        text: "Una aventura estupenda en familia. Juan Carlos un estupendo capitán y el barco fue un maravilla. Muchas gracias!!",
        textEn: "A wonderful family adventure. Juan Carlos is a great captain and the boat was wonderful. Thank you so much!!",
    },
    {
        name: "Laura López",
        date: "agosto de 2026",
        dateEn: "August 2026",
        text: "Fuimos 5 amigas y la verdad es que Juan Carlos no pudo estar más atento con nosotras y el barco era precioso, repetiríamos sin duda!",
        textEn: "There were 5 of us friends and the truth is Juan Carlos couldn't have been more attentive to us and the boat was beautiful, we would definitely do it again!",
    },
    {
        name: "María Cantarero",
        date: "julio de 2026",
        dateEn: "July 2026",
        text: "Gran experiencia! Sin duda lo mejor de nuestra despedida de soltera. Gracias al capitán por el servicio y la atención en todo momento.",
        textEn: "Great experience! Without a doubt the best part of our hen party. Thanks to the captain for the service and attention at all times.",
    },
    {
        name: "Olga Garre",
        date: "agosto de 2026",
        dateEn: "August 2026",
        text: "Una experiencia absolutamente inolvidable. El paseo en barco nos encantó de principio a fin. El barco es muy bonito, pero lo mejor de todo fue Juan Carlos, un tío encantador, súper amable y atento, que hizo que nos sintiéramos como en casa desde el primer momento. Se nota que disfruta de lo que hace y que pone muchísimo cariño en cada detalle. Fue mucho más que un paseo en barco: fue una experiencia para guardar en el recuerdo. Gracias!",
        textEn: "An absolutely unforgettable experience. We loved the boat trip from start to finish. The boat is very beautiful, but the best of all was Juan Carlos, a lovely guy, super kind and attentive, who made us feel at home from the very first moment. You can tell he enjoys what he does and puts so much care into every detail. It was much more than a boat trip: it was an experience to treasure in our memory. Thank you!",
    },
    {
        name: "Anaís Solana",
        date: "julio de 2026",
        dateEn: "July 2026",
        text: "Una tarde de cine con una puesta de sol simplemente espectacular. Nuestro capitán Juan Carlos fantástico súper atento a todo. Ha sido una experiencia maravillosa, repetiremos seguro....",
        textEn: "A picture-perfect afternoon with a simply spectacular sunset. Our captain Juan Carlos was fantastic, super attentive to everything. It has been a wonderful experience, we will definitely repeat it....",
    },
    {
        name: "Francisco José Argandoña Hernández",
        date: "julio de 2026",
        dateEn: "July 2026",
        text: "Una experiencia maravillosa, Juan Carlos súper encantador, en todo momento se preocupa por sus clientes. Volvería a repetir la experiencia sin duda. Travesía de 10",
        textEn: "A wonderful experience, Juan Carlos is super charming, he looks after his clients at all times. I would repeat the experience without a doubt. A 10-out-of-10 trip",
    },
    {
        name: "Marta Linares Hdez. Pinilla",
        date: "julio de 2026",
        dateEn: "July 2026",
        text: "Toda una experiencia!! Juan Carlos encantador, atento, agradable, pendiente de nuestras necesidades siendo super respetuoso. El velero lo mismo que la puesta de sol... imprescindible ya en nuestra escapada anual a La Manga. 10000000% recomendable",
        textEn: "Quite an experience!! Juan Carlos is charming, attentive, pleasant, looking out for our needs while being super respectful. The sailboat, just like the sunset... now an essential part of our annual getaway to La Manga. 10000000% recommended",
    },
    {
        name: "Rosana",
        date: "septiembre de 2026",
        dateEn: "September 2026",
        source: "Click&Boat",
        text: "¡Una experiencia maravillosa de principio a fin! No podemos estar más contentos y satisfechos con el día que pasamos. Juan Carlos fue súper simpático, amable y atento en todo momento. Se preocupó de que no nos faltara absolutamente nada y nos hizo sentir muy cómodos desde el primer momento. Su cercanía, su buen humor y su forma de estar, hicieron que el día fuera todavía más especial. Sin duda, repetiríamos la experiencia con él con los ojos cerrados. ¡Muchísimas gracias, Juan Carlos, por hacernos pasar un día tan bonito y especial! Nos llevamos un recuerdo increíble y una experiencia de 10. 💙⛵✨",
        textEn: "A wonderful experience from start to finish! We couldn't be happier or more satisfied with the day we spent. Juan Carlos was super friendly, kind and attentive at all times. He made sure we wanted for absolutely nothing and made us feel very comfortable from the very first moment. His warmth, his good humour and his way of being made the day even more special. Without a doubt, we would repeat the experience with him with our eyes closed. Thank you so much, Juan Carlos, for giving us such a beautiful and special day! We take away an incredible memory and a 10-out-of-10 experience. 💙⛵✨",
    },
    {
        name: "Antonio Torres",
        date: "septiembre de 2026",
        dateEn: "September 2026",
        text: "Salimos encantados de Lobo de Mar. Juan Carlos se portó fenomenal, incluso se tomó la molestia de ayudarnos a cocinar y estuvo pendiente de todos los detalles durante la jornada. Da gusto cuando te atienden así. Repetiremos seguro.",
        textEn: "We left Lobo de Mar delighted. Juan Carlos treated us brilliantly, he even took the trouble to help us cook and looked after every detail throughout the day. It's a pleasure to be looked after like that. We will definitely repeat.",
    },
    {
        name: "Consuelo",
        date: "agosto de 2026",
        dateEn: "August 2026",
        source: "Click&Boat",
        text: "Hemos pasado un día en barco espectacular, los niños han disfrutado de lo lindo y nosotros de verlos más aún, gracias a Juan Carlos por hacerlo posible por su amabilidad, cercanía, servicial... volveremos a repetir. Os lo recomiendo al 100×100. Gracias",
        textEn: "We had a spectacular day on the boat, the children had a wonderful time and we enjoyed watching them even more, thanks to Juan Carlos for making it possible with his kindness, warmth, helpfulness... we will come back again. I recommend it 100×100. Thank you",
    },
    {
        name: "Santiago",
        date: "agosto de 2026",
        dateEn: "August 2026",
        source: "Click&Boat",
        text: "Muy buena experiencia. Buen trato, muchas facilidades para llegar y salir del puerto. Un placer compartir la experiencia con Juan Carlos.",
        textEn: "A very good experience. Great treatment, lots of facilities to get to and from the port. A pleasure to share the experience with Juan Carlos.",
    },
    {
        name: "Mari Ángeles",
        date: "julio de 2026",
        dateEn: "July 2026",
        source: "Click&Boat",
        rating: 4.5,
        text: "Hemos pasado un día en familia y con amigos muy especial Juan Carlos es super anfitrión super atento con nosotros en todo momento e integrándose con nosotros. Lo mejor de toda la experiencia fueron las dos colchonetas que tiene en la proa, dan mucho juego. Se adaptó en todo momento a nuestro gusto y peticiones muy recomendable.",
        textEn: "We spent a very special day with family and friends. Juan Carlos is a super host, super attentive to us at all times and joining in with us. The best part of the whole experience were the two inflatable loungers he has on the bow, they're great fun. He adapted at all times to our tastes and requests. Highly recommended.",
    },
    {
        name: "María",
        date: "julio de 2026",
        dateEn: "July 2026",
        source: "Click&Boat",
        text: "Espectacular experiencia junto a Juan Carlos! Sin duda repetiremos. Muchas gracias",
        textEn: "A spectacular experience with Juan Carlos! We will definitely repeat. Thank you so much",
    },
    {
        name: "Ana-María Barquero López",
        date: "agosto de 2025",
        dateEn: "August 2025",
        text: "Qué día tan especial vivimos en el Lobo del Mar! Juan Carlos no solo es un gran patrón, sino también un anfitrión de primera: simpático, atento y con un gran amor por el mar que contagia a todos a bordo. Nos llevó a lugares mágicos donde pudimos nadar, relajarnos, admirar y desconectar de todo. Fue mucho más que una salida en barco, fue una experiencia que quedará en nuestra memoria para siempre. El barco está en excelentes condiciones, muy cómodo y muy bien equipado. ¡Gracias!",
        textEn: "What a special day we had on the Lobo del Mar! Juan Carlos is not only a great skipper, but also a first-class host: friendly, attentive and with a great love for the sea that rubs off on everyone on board. He took us to magical places where we could swim, relax, admire and switch off from everything. It was much more than a boat trip, it was an experience that will stay in our memory forever. The boat is in excellent condition, very comfortable and very well equipped. Thank you!",
    },
    {
        name: "Miguel Ángel Muñoz",
        date: "julio de 2025",
        dateEn: "July 2025",
        source: "Google y Click&Boat",
        photo: "/home/opiniones/miguel_angel_munoz.png",
        text: "Una experiencia espectacular. Todo lo relativo al barco estaba genial, muy bien equipado, limpieza perfecta, etc. Y en cuanto al patrón Juan Carlos, sencillamente lo mejor del viaje, un muchacho agradable, enrollado, amable y muy atento de todo lo que fuimos necesitando, nos aconsejó todo lo necesario, nos fue dando indicaciones de cada sitio que pasábamos, datos curiosos, etc. La verdad que si el barco ya merece la pena de por sí, el que lo lleve Juan Carlos le da un plus para un día de 10! Ya le dijimos que repetiremos con él el verano que viene sin ninguna duda. Totalmente recomendable.",
        textEn: "A spectacular experience. Everything about the boat was great, very well equipped, spotlessly clean, etc. And as for the skipper Juan Carlos, simply the best part of the trip, a pleasant, easy-going, kind lad who was very attentive to everything we needed, he advised us on everything necessary, he gave us information about each place we passed, interesting facts, etc. The truth is that if the boat is already worth it on its own, having Juan Carlos at the helm gives it a plus for a 10-out-of-10 day! We already told him we will repeat with him next summer without a doubt. Totally recommended.",
    },
    {
        name: "María Valor",
        date: "agosto de 2025",
        dateEn: "August 2025",
        photo: "/home/opiniones/maria_valor.png",
        text: "Pasamos un día estupendo!!! Gran barco, súper cómodo y patrón muy simpático. Repetiríamos sin dudarlo.",
        textEn: "We had a great day!!! Great boat, super comfortable and a very friendly skipper. We would repeat without hesitation.",
    },
    {
        name: "Eva Zingoni",
        date: "julio de 2025",
        dateEn: "July 2025",
        text: "Un día espectacular e inolvidable a bordo de este barco maravilloso en La Manga! Juan Carlos es una persona seria y adorable y se preocupa por todo y todos. No duden ni un minuto en pasar un día o más navegando con él!",
        textEn: "A spectacular and unforgettable day aboard this wonderful boat in La Manga! Juan Carlos is a serious and lovely person who cares about everything and everyone. Don't hesitate for a minute to spend a day or more sailing with him!",
    },
    {
        name: "Cristina",
        date: "junio de 2025",
        dateEn: "June 2025",
        text: "Una experiencia increíble en alta mar. Estuve con unas amigas en el velero con Juan Carlos como patrón y no puedo estar más contenta con la experiencia. Es super amable, atento y muy profesional. Te respeta totalmente tu espacio e intimidad, pero siempre está disponible para resolver cualquier duda o ayudarte con lo que necesites. Además, se adapta a cualquier imprevisto y lo hace todo muy fácil. Sin duda, lo recomiendo 100% si quieres pasar un día diferente y especial navegando.",
        textEn: "An incredible experience on the open sea. I was with some friends on the sailboat with Juan Carlos as skipper and I couldn't be happier with the experience. He is super kind, attentive and very professional. He totally respects your space and privacy, but is always available to answer any question or help you with whatever you need. He also adapts to any unexpected situation and makes everything very easy. Without a doubt, I recommend it 100% if you want to spend a different and special day sailing.",
    },
    {
        name: "Guillermo Villalba Cuesta",
        date: "junio de 2025",
        dateEn: "June 2025",
        photo: "/home/opiniones/guillermo_villalba.png",
        text: "La experiencia de navegar el fin de semana completo con Juan Carlos, el patrón de Katmandú y gerente de Lobo de Mar Charter, fue impresionante. No solo es excelente en su trabajo, super atento con todo, pero además una gran persona con la que apetece estar en el velero, compartiendo y conversando sobre la navegación o cualquier otro tema. Siempre fue más allá para que nuestra experiencia fuese increíble, disfrutando de sitios tan bonitos como la isla de Tabarca o Cabo Roig. Sin lugar a duda recomendaría a Juan Carlos y su servicio de charter de día o fin de semana completo, es una opción segura con la cual vas a poder disfrutar de tu familia y amigos de una manera diferente y muy especial.",
        textEn: "The experience of sailing the whole weekend with Juan Carlos, the skipper of Katmandú and manager of Lobo de Mar Charter, was impressive. He is not only excellent at his job, super attentive to everything, but also a great person who you enjoy being with on the sailboat, sharing and chatting about sailing or any other topic. He always went above and beyond to make our experience incredible, enjoying beautiful places like Tabarca Island or Cabo Roig. Without a doubt I would recommend Juan Carlos and his day or full-weekend charter service, it is a safe option with which you will be able to enjoy your family and friends in a different and very special way.",
    },
    {
        name: "Victoria Puche",
        date: "julio de 2025",
        dateEn: "July 2025",
        text: "No pudimos elegir mejor barco y compañía! Juan Carlos fue muy agradable y cuidó cada detalle. Nos lo pasamos espectacular y sin duda repetiremos!",
        textEn: "We couldn't have chosen a better boat and company! Juan Carlos was very pleasant and took care of every detail. We had a spectacular time and will definitely repeat!",
    },
    {
        name: "Chus S.O.S",
        date: "agosto de 2025",
        dateEn: "August 2025",
        photo: "/home/opiniones/chus.png",
        text: "Muy buen trato, muy recomendable, repetiremos seguro.",
        textEn: "Very good treatment, highly recommended, we will definitely repeat.",
    },
    {
        name: "Fernando Mendoza",
        date: "junio de 2025",
        dateEn: "June 2025",
        photo: "/home/opiniones/fernando_mendoza.png",
        text: "Un barco espectacular y lleno de detalles. El capitán, un lobo de mar experimentado que surcó las olas con majestuosidad. Sin duda repetiré.",
        textEn: "A spectacular boat full of details. The captain, an experienced sea dog who sailed the waves with majesty. I will definitely repeat.",
    },
    {
        name: "Julio Requena Pico",
        date: "agosto de 2025",
        dateEn: "August 2025",
        photo: "/home/opiniones/julio_requena.png",
        text: "Una experiencia increíble, con compañía inmejorable.",
        textEn: "An incredible experience, with unbeatable company.",
    },
    {
        name: "Alejandro López",
        date: "junio de 2025",
        dateEn: "June 2025",
        text: "Una experiencia mágica que repetiría mil veces. Excelente servicio, barco en perfectas condiciones y total libertad para parar y bañarnos cuando queríamos. Sin duda 10/10 y repetiré el verano que viene.",
        textEn: "A magical experience that I would repeat a thousand times. Excellent service, boat in perfect condition and total freedom to stop and swim whenever we wanted. Definitely 10/10 and I will repeat next summer.",
    },
    {
        name: "Paula",
        date: "julio de 2025",
        dateEn: "July 2025",
        source: "Click&Boat",
        text: "Experiencia increíble, Juan Carlos es un excelente patrón de barco, ha hecho que pasemos un día estupendo. Hemos estado muy a gusto. El velero está perfectamente equipado y es muy cómodo. Recomendadísimo 100%",
        textEn: "Incredible experience, Juan Carlos is an excellent boat skipper, he made us have a great day. We felt very comfortable. The sailboat is perfectly equipped and very comfortable. Highly recommended 100%",
    },
    {
        name: "Elisenda",
        date: "agosto de 2025",
        dateEn: "August 2025",
        source: "Click&Boat",
        text: "Una experiencia genial. Pasamos el día con unos amigos en el velero de Juan Carlos. Tiene una tabla de paddle surf y una colchoneta. Puedes llevar tu comida y bebida. Juan Carlos te aconseja el mejor trayecto y destino según la meteorología y el estado del mar, ofreciéndote varias alternativas. Juan Carlos en todo momento estuvo súper atento y es muy amable. Todo fueron facilidades. ¡Repetiremos!",
        textEn: "A great experience. We spent the day with some friends on Juan Carlos's sailboat. It has a paddle surf board and an inflatable lounger. You can bring your own food and drink. Juan Carlos advises you on the best route and destination depending on the weather and the state of the sea, offering you several alternatives. Juan Carlos was super attentive at all times and is very kind. Everything was made easy for us. We will repeat!",
    },
    {
        name: "Inmaculada",
        date: "agosto de 2025",
        dateEn: "August 2025",
        source: "Click&Boat",
        text: "Ha sido una experiencia fantástica. Juan Carlos nos ha hecho pasar un día inolvidable, sin duda repetiremos y lo recomendaremos. Muchas gracias.",
        textEn: "It has been a fantastic experience. Juan Carlos made us have an unforgettable day, without a doubt we will repeat and recommend it. Thank you very much.",
    },
    {
        name: "Ana",
        date: "junio de 2025",
        dateEn: "June 2025",
        source: "Click&Boat",
        text: "Experiencia increíble. El barco una pasada y Juan Carlos un 10, pendiente de nosotras, atento, nos amarró colchonetas al barco para bañarnos en alta mar. Pasamos un día espectacular. Recomendamos y repetiremos.",
        textEn: "Incredible experience. The boat was amazing and Juan Carlos a 10, looking out for us, attentive, he tied the inflatable loungers to the boat so we could swim in the open sea. We had a spectacular day. We recommend it and will repeat.",
    },
    {
        name: "Carmen",
        date: "junio de 2025",
        dateEn: "June 2025",
        source: "Click&Boat",
        text: "La comunicación con Juan Carlos ha sido de 10, muy atento en todo momento. El día de navegación también de 10, disfrutamos mucho de la navegación, del fondeo en Cabo de Palos y de los baños. Éramos un grupo de amigos, algunos con experiencia en navegación y otros no, y el plan se adaptó perfectamente a los gustos de todos. Es una gran opción para pasar un buen día en el mar. Volveremos!!",
        textEn: "Communication with Juan Carlos has been a 10, very attentive at all times. The sailing day was also a 10, we really enjoyed the sailing, anchoring at Cabo de Palos and the swims. We were a group of friends, some with sailing experience and others not, and the plan adapted perfectly to everyone's tastes. It is a great option for a good day at sea. We will be back!!",
    },
    {
        name: "Beatriz",
        date: "agosto de 2024",
        dateEn: "August 2024",
        source: "Click&Boat",
        text: "Patrón super amable, pendiente todo el rato de lo que necesitas y que estés a gusto. Los niños lo han pasado genial, nos dejó tabla de pádel surf, y gafas con snorkel. El barco muy cuidado, y chalecos de los niños nuevos y con baliza. ¡Repetiremos!",
        textEn: "Super friendly skipper, attentive the whole time to what you need and to making sure you are comfortable. The children had a great time, he let us use the paddle surf board, and snorkel masks. The boat is very well kept, and the children's life jackets were new and with a beacon. We will repeat!",
    },
    {
        name: "Carmen María",
        date: "agosto de 2024",
        dateEn: "August 2024",
        source: "Click&Boat",
        text: "Ha sido nuestra primera vez y hemos terminado encantados. Juan Carlos ha sido muy atento y se ha ocupado de todas nuestras necesidades, atento continuamente de que estuviéramos bien y ofreciendo todo tipo de comodidades. Además teníamos previsto navegar la tarde anterior y como hacía mal tiempo nos sugirió cambiar el día para que todo fuera estupendo y así resultó. Sin duda repetiríamos con él y su barco.",
        textEn: "It was our first time and we ended up delighted. Juan Carlos was very attentive and took care of all our needs, constantly making sure we were well and offering all kinds of comforts. We had also planned to sail the previous afternoon and as the weather was bad he suggested changing the day so that everything would be great, and so it turned out. Without a doubt we would repeat with him and his boat.",
    },
    {
        name: "María",
        date: "agosto de 2024",
        dateEn: "August 2024",
        source: "Click&Boat",
        text: "La navegación en el barco Katmandú fue una maravilla. Nos acogió de 10, súper atento y el barco perfecto y súper confortable. Repetiremos sin duda. Recomendable 100%. Gracias por todo Juan Carlos!",
        textEn: "Sailing on the Katmandú boat was wonderful. He welcomed us brilliantly, super attentive and the boat perfect and super comfortable. We will definitely repeat. 100% recommended. Thanks for everything Juan Carlos!",
    },
    {
        name: "Anton",
        date: "agosto de 2024",
        dateEn: "August 2024",
        source: "Click&Boat",
        text: "Experiencia top y Juan Carlos el patrón persona increíble que te da todo tipo de facilidades para disfrutar al máximo.",
        textEn: "Top experience and Juan Carlos the skipper is an incredible person who gives you all kinds of facilities to enjoy it to the fullest.",
    },
];

const avatarColors = [
    "bg-azul", "bg-azul-oscuro", "bg-acento", "bg-gris-oscuro", "bg-verde-whatsapp",
    "bg-azul", "bg-azul-oscuro", "bg-acento", "bg-gris-oscuro", "bg-verde-whatsapp",
];

const borderColors = [
    "#4381d1", "#006090", "#f09a00", "rgb(35,40,43)", "#075E54",
    "#4381d1", "#006090", "#f09a00", "rgb(35,40,43)", "#075E54",
];

function GoogleLogo({ size = 18 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M9 3.48c1.69 0 2.83.73 3.48 1.34l2.54-2.48C13.46.89 11.43 0 9 0 5.48 0 2.44 2.02.96 4.96l2.91 2.26C4.6 5.05 6.62 3.48 9 3.48z" fill="#EA4335"/>
            <path d="M17.64 9.2c0-.74-.06-1.28-.19-1.84H9v3.34h4.96c-.1.83-.64 2.08-1.84 2.92l2.84 2.2c1.7-1.57 2.68-3.88 2.68-6.62z" fill="#4285F4"/>
            <path d="M3.88 10.78A5.54 5.54 0 0 1 3.58 9c0-.62.11-1.22.29-1.78L.96 4.96A9.008 9.008 0 0 0 0 9c0 1.45.35 2.82.96 4.04l2.92-2.26z" fill="#FBBC05"/>
            <path d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.84-2.2c-.76.53-1.78.9-3.12.9-2.38 0-4.4-1.57-5.12-3.74L.97 13.04C2.45 15.98 5.48 18 9 18z" fill="#34A853"/>
        </svg>
    );
}


function Stars({ rating = 5, className = "text-sm", lang = "es" }: { rating?: number; className?: string; lang?: "es" | "en" }) {
    const full = Math.floor(rating);
    const half = rating % 1 !== 0;
    return (
        <span className={`text-acento tracking-wider flex-shrink-0 ${className}`} aria-label={lang === "en" ? `${rating} out of 5 stars` : `${rating.toString().replace('.', ',')} de 5 estrellas`}>
            {'★'.repeat(full)}{half ? '⯨' : ''}{'☆'.repeat(5 - full - (half ? 1 : 0))}
        </span>
    );
}

function SourceLabel({ source = 'Google', lang = "es" }: { source?: Review['source']; lang?: "es" | "en" }) {
    const sourceText = lang === "en" && source === 'Google y Click&Boat' ? 'Google and Click&Boat' : source;
    return (
        <div className="flex items-center gap-1.5 pt-2 border-t border-gray-100">
            {source !== 'Click&Boat' ? <GoogleLogo size={14} /> : <span aria-hidden="true" className="text-azul text-sm">⛵</span>}
            <span className="text-xs text-gris-claro">{lang === "en" ? `Review on ${sourceText}` : `Reseña de ${sourceText}`}</span>
        </div>
    );
}

export default function OpinionesSection({ lang = "es" }: { lang?: "es" | "en" }) {
    const en = lang === "en";
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const modalSwipeX = useRef(0);

    const onModalTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        modalSwipeX.current = e.touches[0].clientX;
        e.stopPropagation();
    };

    const onModalTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
        const dx = modalSwipeX.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 50) {
            setSelectedIndex(prev => {
                if (prev === null) return null;
                return dx > 0
                    ? (prev + 1) % reviews.length
                    : (prev - 1 + reviews.length) % reviews.length;
            });
        }
        e.stopPropagation();
    };

    useEffect(() => {
        if (selectedIndex === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') setSelectedIndex(p => p !== null ? (p + 1) % reviews.length : null);
            else if (e.key === 'ArrowLeft') setSelectedIndex(p => p !== null ? (p - 1 + reviews.length) % reviews.length : null);
            else if (e.key === 'Escape') setSelectedIndex(null);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [selectedIndex]);

    const selected = selectedIndex !== null ? reviews[selectedIndex] : null;
    const rows = [
        reviews.map((review, index) => ({ review, index })).filter(({ index }) => index % 2 === 0),
        reviews.map((review, index) => ({ review, index })).filter(({ index }) => index % 2 === 1),
    ];

    return (
        <section id="opiniones" className="scroll-mt-[88px] md:scroll-mt-28 py-16 overflow-hidden">
            <div className="max-w-3xl mx-auto text-center px-4 mb-10">
                <h2 className="text-azul-oscuro text-4xl font-bold mb-2">
                    {en ? "What our clients say" : "Lo que dicen nuestros clientes"}
                </h2>
                <p className="text-gris-claro text-lg mb-4">{en ? "+100 happy clients aboard Katmandú!" : "+100 clientes contentos con Katmandú!"}</p>
                <div className="flex items-center justify-center gap-x-3 gap-y-2 flex-wrap">
                    <span className="inline-flex items-center gap-2">
                        <Stars className="text-lg" lang={lang} />
                        <span className="font-bold text-gris-oscuro">{en ? "5.0" : "5,0"}</span>
                        <span className="text-gris-claro">{en ? "· 19 reviews on" : "· 19 reseñas en"}</span>
                        <a
                            href="https://maps.app.goo.gl/7nqsUgrXmdJUkgA27"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 group"
                        >
                            <GoogleLogo size={16} />
                            <span className="font-semibold text-gris-oscuro">Google</span>
                        </a>
                    </span>
                    <span className="hidden sm:inline text-gris-claro" aria-hidden="true">|</span>
                    <span className="text-gris-claro"><span aria-hidden="true">⛵</span> {en ? "15 reviews on" : "15 reseñas en"} <span className="font-semibold text-gris-oscuro">Click&amp;Boat</span></span>
                </div>
            </div>

            {/* Carrusel de reseñas en dos filas */}
            <div className="relative space-y-5" aria-label={en ? "Client reviews" : "Reseñas de clientes"}>
                <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 sm:w-20 z-10 bg-gradient-to-r from-white to-transparent" />
                <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 sm:w-20 z-10 bg-gradient-to-l from-white to-transparent" />
                {rows.map((row, rowIndex) => (
                    <div key={rowIndex} className="overflow-hidden">
                        <div
                            className={`flex gap-5 px-3 py-2 w-max ${rowIndex === 0 ? 'reviews-track' : 'reviews-track-reverse'}`}
                            style={{ animationDuration: rowIndex === 0 ? '95s' : '105s' }}
                        >
                            {[...row, ...row].map(({ review, index }, i) => (
                                <button
                                    type="button"
                                    key={`${index}-${i}`}
                                    aria-hidden={i >= row.length}
                                    tabIndex={i >= row.length ? -1 : 0}
                                    className="flex-shrink-0 w-64 sm:w-72 text-left bg-azul-claro-fondo/40 rounded-2xl p-5 sm:p-6 flex flex-col gap-3 opinion-card border-t-4 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-azul-claro"
                                    style={{ borderTopColor: borderColors[index % borderColors.length] }}
                                    onClick={() => setSelectedIndex(index)}
                                >
                                    <span className="flex items-start justify-between gap-2">
                                        <span className="flex items-center gap-3 min-w-0">
                                            {review.photo ? (
                                                <img src={review.photo} alt="" width={40} height={40} loading="lazy" decoding="async" className="w-10 h-10 rounded-full flex-shrink-0 object-cover" />
                                            ) : (
                                                <span className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-base ${avatarColors[index % avatarColors.length]}`}>
                                                    {review.name.charAt(0).toUpperCase()}
                                                </span>
                                            )}
                                            <span className="min-w-0">
                                                <span className="block font-semibold text-gris-oscuro text-sm leading-tight truncate">{review.name}</span>
                                                <span className="block text-xs text-gris-claro mt-0.5">{en ? review.dateEn : review.date}</span>
                                            </span>
                                        </span>
                                        <Stars rating={review.rating} lang={lang} />
                                    </span>
                                    <span className="text-gris-claro text-sm leading-relaxed line-clamp-5">{en ? review.textEn : review.text}</span>
                                    <SourceLabel source={review.source} lang={lang} />
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {selected && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                    onClick={() => setSelectedIndex(null)}
                    style={{ touchAction: 'none' }}
                >
                    <div
                        className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl relative"
                        onClick={e => e.stopPropagation()}
                        onTouchStart={onModalTouchStart}
                        onTouchEnd={onModalTouchEnd}
                    >
                        {/* Close */}
                        <button
                            onClick={() => setSelectedIndex(null)}
                            className="absolute top-4 right-4 text-gris-claro hover:text-gris-oscuro w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-lg"
                            aria-label={en ? "Close" : "Cerrar"}
                        >
                            ✕
                        </button>

                        {/* Prev */}
                        <button
                            onClick={() => setSelectedIndex(prev => prev !== null ? (prev - 1 + reviews.length) % reviews.length : null)}
                            className="absolute left-2 top-1/2 -translate-y-1/2 text-gris-claro hover:text-gris-oscuro w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-3xl leading-none"
                            aria-label={en ? "Previous" : "Anterior"}
                        >
                            ‹
                        </button>

                        {/* Next */}
                        <button
                            onClick={() => setSelectedIndex(prev => prev !== null ? (prev + 1) % reviews.length : null)}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gris-claro hover:text-gris-oscuro w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-3xl leading-none"
                            aria-label={en ? "Next" : "Siguiente"}
                        >
                            ›
                        </button>

                        {/* Content */}
                        <div className="px-6">
                            <div className="flex items-center gap-3 mb-4">
                                {selected.photo ? (
                                    <img src={selected.photo} alt="" width={48} height={48} decoding="async" className="w-12 h-12 rounded-full flex-shrink-0 object-cover" />
                                ) : (
                                    <div className={`w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-lg ${avatarColors[(selectedIndex ?? 0) % avatarColors.length]}`}>
                                        {selected.name.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <div>
                                    <p className="font-semibold text-gris-oscuro leading-tight">{selected.name}</p>
                                    <p className="text-sm text-gris-claro mt-0.5">{en ? selected.dateEn : selected.date}</p>
                                </div>
                                <span className="ml-auto"><Stars rating={selected.rating} className="text-base" lang={lang} /></span>
                            </div>
                            <p className="text-gris-claro leading-relaxed text-sm mb-4">{en ? selected.textEn : selected.text}</p>
                            <SourceLabel source={selected.source} lang={lang} />
                        </div>

                        <p className="text-center text-xs text-gris-claro mt-5">{(selectedIndex ?? 0) + 1} / {reviews.length}</p>
                    </div>
                </div>
            )}

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
                <a
                    href={en ? whatsappUrlEn() : whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex justify-center items-center gap-2 bg-acento text-white font-bold px-6 py-3 rounded-full hover:bg-acento/90 transition-colors duration-300"
                >
                    {en ? "Book your date" : "Reserva tu fecha"}
                    <span aria-hidden="true">→</span>
                </a>
                <a
                    href="https://g.page/r/CfQ1uKsviPF5EBM/review"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex justify-center items-center gap-2 border-2 border-azul text-azul font-semibold px-6 py-3 rounded-full hover:bg-azul hover:text-white transition-colors duration-300"
                >
                    {en ? "Leave us your review on Google" : "Déjanos tu reseña en Google"}
                </a>
            </div>
        </section>
    );
}
