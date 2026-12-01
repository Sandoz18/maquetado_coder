import destinoImg from '../../assets/viajeros2.jpg';
import actividadImg from '../../assets/experiencias.jpg';
import experienciasImg from '../../assets/destinos.jpg';
const cardsData = [
    {
        id:1,
        title: "Destinos",
    description: "Encontrá los rincones más increíbles del país.",
    text: "Planificá tu viaje perfecto con guías detalladas y propuestas exclusivas para descubrir nuevos horizontes.",
        image: destinoImg,
        link: "/destinos"
    },
    {
        id:2,
       title: "Actividades",
    description: "Viví experiencias inolvidables y llenas de adrenalina.",
    text: "Sumate a propuestas únicas que van a transformar tus vacaciones en una gran aventura.",
        image: actividadImg,
        link: "/actividades"
    },
    {
        id:3,
        title: "Experiencias",
        description: "Conectá con la esencia local de cada lugar.",
        text: "Explorá culturas vibrantes y tradiciones auténticas para crear recuerdos que perduren para siempre.",
        image: experienciasImg,
        link: "/experiencias"
    }
];

export default cardsData;