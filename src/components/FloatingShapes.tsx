const FloatingShapes = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Filled circles */}
    <div className="absolute top-28 left-24 w-14 h-14 rounded-full bg-primary/30 float-shape" />
    <div className="absolute top-64 left-12 w-4 h-4 rounded-full bg-primary/50 float-shape-delayed" />
    <div className="absolute top-[45%] right-20 w-10 h-10 rounded-full bg-primary/40 float-shape" />
    <div className="absolute bottom-32 right-[15%] w-6 h-6 rounded-full bg-primary/20 float-shape-delayed" />
    <div className="absolute bottom-48 left-[20%] w-8 h-8 rounded-full border border-primary/20 float-shape" />
    
    {/* Outlined shapes */}
    <div className="absolute top-20 right-[12%] w-20 h-20 rounded-2xl border border-primary/15 rotate-45 float-shape-delayed" />
    <div className="absolute bottom-[25%] left-8 w-12 h-12 rounded-full border border-primary/10 float-shape" />
  </div>
);

export default FloatingShapes;
