import Slider from 'react-slick';
import { Star } from 'lucide-react';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface Testimonial {
  name: string;
  company: string;
  text: string;
  avatar: string;
}

export function TestimonialsSlider() {
  const testimonials: Testimonial[] = [
    {
      name: "Carlos Silva",
      company: "CEO - TechStart",
      text: "A Benna Software transformou nossa presença digital. O resultado superou todas as expectativas!",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100"
    },
    {
      name: "Maria Santos",
      company: "Diretora - Fashion Store",
      text: "Nosso e-commerce triplicou as vendas após o lançamento. Equipe profissional e atenciosa!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100"
    },
    {
      name: "João Oliveira",
      company: "Fundador - FitApp",
      text: "O aplicativo ficou perfeito! Design moderno e funcionalidades que nossos usuários adoram.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"
    },
    {
      name: "Ana Paula",
      company: "Gerente - Consultoria Pro",
      text: "Sistema personalizado que automatizou todos nossos processos. Economia de tempo impressionante!",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <div className="testimonials-slider">
      <Slider {...settings}>
        {testimonials.map((testimonial, index) => (
          <div key={index} className="px-3">
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 h-full">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 text-lg mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-white">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">{testimonial.company}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}