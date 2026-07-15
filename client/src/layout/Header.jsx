const Header = () => {
  return (
    <header className="sticky top-0 z-40 bg-[#0b1120]/80 backdrop-blur-xl border-b border-slate-800/50 pt-6 pb-4 px-6 md:px-12 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <img 
          src="/logo.svg" 
          alt="TodoList Logo" 
          className="w-7 h-7 object-contain"
        />
        <h1 className="text-xl font-bold text-white tracking-tight leading-none relative -top-[1px]">
          TodoList
        </h1>
      </div>
    </header>
  );
};

export default Header;
