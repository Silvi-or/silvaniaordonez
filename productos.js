
const productos = [

    {
        nombre: "Detox",
        categoria: "Control de Peso",
        imagen: "img/productos/detox.jpg",
        descripcion: "Apoyo al bienestar digestivo y hábitos saludables."
    },
    {
        nombre: "Online Fit",
        categoria: "Control de Peso",
        imagen: "img/productos/onlifit.jpg",
        descripcion: "Complemento para objetivos de control de peso."
    },
    {
        nombre: "Black Coffee Fit",
        categoria: "Control de Peso",
        imagen: "img/productos/balckcoffeefit.jpg",
        descripcion: "Bebida a base de café para acompañar tu rutina diaria."
    },
    {
        nombre: "Full Energy",
        categoria: "Energía",
        imagen: "img/productos/fullenergy.jpg",
        descripcion: "Complemento pensado para personas con un estilo de vida activo."
    },
    {
        nombre: "Energy Mora",
        categoria: "Energía",
        imagen: "img/productos/energymora.jpg",
        descripcion: "Bebida energética con sabor a mora."
    },
    {
        nombre: "Creatina",
        categoria: "Energía",
        imagen: "img/productos/creatina.jpg",
        descripcion: "Suplemento utilizado en entrenamientos y actividad física."
    },
    {
        nombre: "Power Kids",
        categoria: "Nutrición",
        imagen: "img/productos/powerkids.jpg",
        descripcion: "Complemento nutricional para niños."
    },
    {
        nombre: "Batido Nutricional",
        categoria: "Nutrición",
        imagen: "img/productos/batidonutri.jpg",
        descripcion: "Batido diseñado para complementar la alimentación diaria."
    },
    {
        nombre: "Flexi Grow",
        categoria: "Articulaciones",
        imagen: "img/productos/flexigrow.jpg",
        descripcion: "Colágeno hidrolizado. Producto enfocado al bienestar articular."
    },
    {
        nombre: "Collagen Reno-Vart Pluss",
        categoria: "Articulaciones",
        imagen: "img/productos/colageno.jpg",
        descripcion: "Complemento con colágeno para el bienestar diario."
    },
    {
        nombre: "Nervizen",
        categoria: "Descanso",
        imagen: "img/productos/nervizen.jpg",
        descripcion: "Producto para acompañar tu bienestar y equilibrio diario."
    },
    {
        nombre: "Melatonina",
        categoria: "Descanso",
        imagen: "img/productos/melatonina.jpg",
        descripcion: "Complemento con melatonina."
    },
    {
        nombre: "Glicinato de Magnesio",
        categoria: "Descanso",
        imagen: "img/productos/glicinato.jpg",
        descripcion: "Suplemento de magnesio."
    },
    {
        nombre: "Cannabis Life Full Spectrum",
        categoria: "CBD",
        imagen: "img/productos/spectrum.jpg",
        descripcion: "Producto de la línea CBD."
    },
    {
        nombre: "The One ungüento de Cannabis PREMIUM",
        categoria: "CBD",
        imagen: "img/productos/theone.jpg",
        descripcion: "Producto premium de la línea CBD."
    },
    {
        nombre: "Ungüento de Cannabis",
        categoria: "CBD",
        imagen: "img/productos/unguento.jpg",
        descripcion: "Producto de aplicación tópica para uso externo."
    },
    {
        nombre: "Protector Solar CBM",
        categoria: "CBD",
        imagen: "img/productos/protectorsolar.jpg",
        descripcion: "Protector solar para el cuidado de la piel."
    },
    {
        nombre: "Crema Facial de Cannabis",
        categoria: "Belleza",
        imagen: "img/productos/cremafacial.jpg",
        descripcion: "Producto de cuidado facial de la línea CBD."
    },
    {
        nombre: "H2O Brillante-Agua Alcalina",
        categoria: "Bienestar",
        imagen: "img/productos/agua.jpg",
        descripcion: "Agua formulada para complementar hábitos saludables."
    },
    {
        nombre: "Floraplus-Probiótico y Prebiótico",
        categoria: "Bienestar",
        imagen: "img/productos/floraplus.jpg",
        descripcion: "Complemento para el bienestar general."
    },
    {
        nombre: "Spirulina Brillante",
        categoria: "Bienestar",
        imagen: "img/productos/spirulina.jpg",
        descripcion: "Suplemento elaborado a base de alga de espirulina y té verde."
    },
    {
        nombre: "Fortamax",
        categoria: "Bienestar",
        imagen: "img/productos/fortamax.jpg",
        descripcion: "Complemento para el cuidado diario."
    },
    {
        nombre: "Ultra Oxigenador",
        categoria: "Bienestar",
        imagen: "img/productos/ultraoxigenador.jpg",
        descripcion: "Producto de apoyo al bienestar integral."
    },
    {
        nombre: "Warmi",
        categoria: "Bienestar",
        imagen: "img/productos/warmi.jpg",
        descripcion: "Producto especializado para el bienestar femenino."
    },
    {
        nombre: "Aloe Elite",
        categoria: "Bienestar",
        imagen: "img/productos/aloeelite.jpg",
        descripcion: "Producto elaborado con aloe."
    },
    {
        nombre: "Carbón Activado",
        categoria: "Bienestar",
        imagen: "img/productos/carbon.jpg",
        descripcion: "Complemento de bienestar."
    },
    {
        nombre: "Choco Tabs",
        categoria: "Nutrición",
        imagen: "img/productos/chocotabs.jpg",
        descripcion: "Producto nutricional con sabor a chocolate."
    },
    {
        nombre: "Colina",
        categoria: "Bienestar",
        imagen: "img/productos/colina.jpg",
        descripcion: "Complemento nutricional."
    },
    {
        nombre: "Be Clear gotas de miel de Melipona",
        categoria: "Bienestar",
        imagen: "img/productos/colirio.jpg",
        descripcion: "Producto natural de cuidado específico."
    },
    {
        nombre: "Desodorante Mentolado-unisex",
        categoria: "Belleza",
        imagen: "img/productos/desodorante.jpg",
        descripcion: "Desodorante para cuidado personal."
    },
    {
        nombre: "Doble Capuccino",
        categoria: "Nutrición",
        imagen: "img/productos/doblecapuccino.jpg",
        descripcion: "Bebida instantánea sabor capuccino."
    },
    {
        nombre: "Endulzante líquido no calórico CBM",
        categoria: "Nutrición",
        imagen: "img/productos/endulzante.jpg",
        descripcion: "Alternativa para endulzar bebidas y alimentos."
    },
    {
        nombre: "Healds Alóe Vera",
        categoria: "Bienestar",
        imagen: "img/productos/healds.jpg",
        descripcion: "Producto para complementar el cuidado diario."
    },
    {
        nombre: "CBD Jabón",
        categoria: "Belleza",
        imagen: "img/productos/jabon.jpg",
        descripcion: "Producto para higiene personal."
    },
    {
        nombre: "Moca ganox",
        categoria: "Bienestar",
        imagen: "img/productos/mocaganox.jpg",
        descripcion: "Complemento para el bienestar general."
    },
    {
        nombre: "Oxygen Spray Antibacterial",
        categoria: "Bienestar",
        imagen: "img/productos/oxygen.jpg",
        descripcion: "Producto de uso complementario."
    },
    {
        nombre: "Perfume mujer - Perfume varón",
        categoria: "Belleza",
        imagen: "img/productos/perfume.jpg",
        descripcion: "Fragancias para uso diario."
    },
    {
        nombre: "Protein Form",
        categoria: "Nutrición",
        imagen: "img/productos/proteinform.jpg",
        descripcion: "Aporte proteico para complementar la alimentación."
    },
    {
        nombre: "Resveratrol",
        categoria: "Bienestar",
        imagen: "img/productos/revastrol.jpg",
        descripcion: "Complemento para un estilo de vida saludable."
    },
    {
        nombre: "CBM Intimate Care Serum-Suero de cuidado Íntimo",
        categoria: "Belleza",
        imagen: "img/productos/suerointimo.jpg",
        descripcion: "Producto de cuidado personal."
    },
    {
        nombre: "Therapeutic Oil",
        categoria: "CBD",
        imagen: "img/productos/terapiaceite.jpg",
        descripcion: "Aceite de la línea CBD."
    },
    {
        nombre: "CBD Tónico Facial",
        categoria: "Belleza",
        imagen: "img/productos/tonico.jpg",
        descripcion: "Tónico para cuidado facial."
    },
    {
        nombre: "Stronger V8",
        categoria: "Nutrición",
        imagen: "img/productos/v8.jpg",
        descripcion: "Complemento nutricional."
    },
    {
        nombre: "Brakamoros",
        categoria: "Hidratante",
        imagen: "img/productos/brakamoros.jpg",
        descripcion: "Producto para complementar la hidratación diaria."
    }

];
