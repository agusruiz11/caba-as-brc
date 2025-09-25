import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CabinGallery = () => {
  const [activeTab, setActiveTab] = useState('4-personas');

  const cabinTypes = {
    '4-personas': {
      title: 'Cabaña para 4 Personas',
      description: 'Ideal para familias pequeñas o parejas que buscan intimidad',
      capacity: '4 personas',
      size: '65 m²',
      features: ['2 dormitorios', '1 baño completo', 'Cocina equipada', 'Deck privado', 'Chimenea', 'Vista al lago'],
      images: [
        {
          title: "Exterior Cabaña 4 personas",
          description: "Vista frontal con deck y montañas de fondo",
          src: "https://images.unsplash.com/photo-1511443561586-56af73fd0dff"
        },
        {
          title: "Sala de Estar",
          description: "Espacio acogedor con chimenea y ventanales",
          src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7"
        },
        {
          title: "Dormitorio Principal",
          description: "Cama matrimonial con vista panorámica",
          src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace"
        },
        {
          title: "Segundo Dormitorio",
          description: "Dormitorio con dos camas individuales",
          src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304"
        },
        {
          title: "Cocina Equipada",
          description: "Cocina completa con electrodomésticos modernos",
          src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136"
        },
        {
          title: "Baño Completo",
          description: "Baño moderno con ducha escocesa",
          src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a"
        }
      ]
    },
    '6-personas': {
      title: 'Cabaña para 6 Personas',
      description: 'Perfecta para familias grandes o grupos de amigos',
      capacity: '6 personas',
      size: '95 m²',
      features: ['3 dormitorios', '2 baños completos', 'Cocina amplia', 'Deck grande', 'Chimenea', 'Vista panorámica', 'Parrilla'],
      images: [
        {
          title: "Exterior Cabaña 6 personas",
          description: "Cabaña amplia con deck extenso y vista al lago",
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4"
        },
        {
          title: "Sala de Estar Amplia",
          description: "Espacio generoso con chimenea y sofás cómodos",
          src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"
        },
        {
          title: "Dormitorio Principal",
          description: "Suite principal con baño privado",
          src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304"
        },
        {
          title: "Segundo Dormitorio",
          description: "Dormitorio con cama matrimonial",
          src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace"
        },
        {
          title: "Tercer Dormitorio",
          description: "Dormitorio con literas para niños",
          src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"
        },
        {
          title: "Cocina Amplia",
          description: "Cocina espaciosa con isla central",
          src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136"
        },
        {
          title: "Baño Principal",
          description: "Baño principal con bañera",
          src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a"
        },
        {
          title: "Segundo Baño",
          description: "Baño secundario con ducha",
          src: "https://images.unsplash.com/photo-1620626011761-996317b8d101"
        },
        {
          title: "Deck y Parrilla",
          description: "Terraza amplia con parrilla y vista panorámica",
          src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4"
        }
      ]
    }
  };

  const currentCabin = cabinTypes[activeTab];

  return (
    <section id="cabin-gallery" className="py-20" style={{ backgroundColor: '#FDFBEE' }}>
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-forest mb-6">
            Nuestras Cabañas
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Elige la cabaña perfecta para tu estadía en la naturaleza patagónica
          </p>
        </motion.div>

        {/* Pestañas de selección */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 rounded-full p-1 inline-flex">
            {Object.keys(cabinTypes).map((tabKey) => (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === tabKey
                    ? 'bg-forest text-white shadow-lg transform scale-105'
                    : 'text-gray-600 hover:text-forest hover:bg-white'
                }`}
              >
                {tabKey === '4-personas' ? '4 Personas' : '6 Personas'}
              </button>
            ))}
          </div>
        </div>

        {/* Información de la cabaña seleccionada */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 mb-12 border border-green-100"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-3xl font-bold text-forest mb-4">
                {currentCabin.title}
              </h3>
              <p className="text-lg text-slate-600 mb-6">
                {currentCabin.description}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                  <div className="text-2xl font-bold text-forest">{currentCabin.capacity}</div>
                  <div className="text-sm text-gray-600">Capacidad</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center shadow-sm">
                  <div className="text-2xl font-bold text-forest">{currentCabin.size}</div>
                  <div className="text-sm text-gray-600">Superficie</div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-forest mb-3">Características:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {currentCabin.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-sm text-slate-600">
                      <div className="w-2 h-2 bg-forest rounded-full mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src={currentCabin.images[0].src}
                alt={currentCabin.images[0].title}
                className="w-full h-80 object-cover rounded-xl shadow-lg"
              />
              <div className="absolute bottom-4 left-4 bg-black/60 text-white p-3 rounded-lg">
                <h4 className="font-semibold">{currentCabin.images[0].title}</h4>
                <p className="text-sm text-gray-200">{currentCabin.images[0].description}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Galería de imágenes */}
        <motion.div
          key={`gallery-${activeTab}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-forest mb-8 text-center">
            Galería de Fotos - {currentCabin.title}
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentCabin.images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl shadow-lg">
                  <img 
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" 
                    alt={`${image.title} - ${image.description}`}
                    src={image.src}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 text-white">
                      <h4 className="font-semibold text-lg">{image.title}</h4>
                      <p className="text-sm text-gray-200">{image.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CabinGallery;