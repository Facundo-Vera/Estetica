const TreatmentCard = ({ title, description, image, items ,id}) => {
  return (
    <div  id={id} className="flex flex-col md:flex-row items-center gap-8 p-6 scroll-mt-24">
      <div className="w-full md:w-1/3 overflow-hidden rounded-2xl ">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover  "
        />
      </div>

    
      <div className="w-full md:w-2/3 space-y-4">
        <h3 className="text-2xl font-serif text-gray-800 italic">{title}</h3>
        
        <p className="text-gray-500 text-sm leading-relaxed">
          {description}
        </p>

      
        {items && (
          <ul className="grid grid-cols-2 gap-2">
            {items.map((item, index) => (
              <li key={index} className="flex items-center gap-2 text-xs text-gray-400 uppercase ">
                <span className="w-1 h-1 bg-primary rounded-full"></span>
                {item}
              </li>
            ))}
          </ul>
        )}

        <button className="mt-4 px-6 py-2 border border-primary/30 text-primary text-xs uppercase tracking-widest rounded-full hover:bg-primary hover:text-white transition-colors duration-300">
          Ver más detalles
        </button>
      </div>
    </div>
  );
};

export default TreatmentCard;