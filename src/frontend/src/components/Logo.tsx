export default function Logo() {
  return (
    <div className="relative group">
      <div className="absolute -inset-4 bg-gradient-to-r from-pizza-sauce via-pizza-cheese to-pizza-crust rounded-full blur-xl opacity-75 group-hover:opacity-100 transition duration-300"></div>
      <div className="relative bg-white rounded-full p-2 shadow-2xl ring-4 ring-white/50">
        <img 
          src="/assets/IMG_9616.jpeg" 
          alt="PizzaPug Logo" 
          className="w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full object-cover"
        />
      </div>
    </div>
  );
}
