import { ChevronDown, MapPin, Menu, Search, ShoppingBag } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
	return (
		<header className="sticky top-0 z-50 border-b border-gray-200 px-2 w-[95] lg:w-[85dvw] mx-auto">

			<div className="container mx-auto px-2 py-2 flex items-center justify-between gap-4 md:gap-8">
				{/* LOgo  */}
				<a href="/" className=" flex items-center py-2">
					<span className="text-3xl font-extrabold tracking-tight text-slate-900">
						n<span className="text-blue-600">e</span>xi
					</span>
				</a>

				{/* SearchBar */}
				<div className="flex-1 max-w-2xl hidden md:flex items-center relative">
					<div className="absolute left-0 pl-3 flex items-center pointer-events-none">
						<Search className="w-5 h-5 text-gray-400" />
					</div>
					<input
						type="text"
						placeholder="Search for products..."
						className="w-full pl-10 pr-12 py-3 outline-none border-1 rounded-full bg-slate-50 border-gray-200  focus-visible:ring-2 focus-visible:ring-blue-200"
					/>
					<div className="absolute inset-y-0 right-2 flex items-center justify-center">
						<button
							type="button"
							className="flex items-center justify-center rounded-full h-10 w-10 bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all duration-300">
							<Search className="h-5 w-5 text-white" />
						</button>
					</div>
				</div>

				{/* Right Actions  */}
				<div className="flex items-center justify-between gap-4 md:gap-12">
					<div className="hidden lg:flex items-center gap-2 text-sm">
						<MapPin className="h-5 w-5 text-gray-400" />
						<div className="flex flex-col">
							<span className="text-xs text-gray-400">
								Delivering to Dubai
							</span>
							<span className="font-semibold text-gray-800">
								Update Location
							</span>
						</div>
					</div>
					{/* Cart */}
					<div className="flex items-center gap-1 cursor-pointer hover:text-blue-600 text-gray-600 transition-all duration-300 active:scale-95 ">
						<button>
							<ShoppingBag/>
						</button>
						<span className="font-semibold">Cart</span>
					</div>
					{/* User Profile */}
                    <div className="sm:flex items-center gap-1 cursor-pointer ">
                        <div className="flex items-center">

                            <img src="/female.jpg"
								className=" hidden rounded-full w-15 h-15 active:scale-95 duration-200 transition-all" alt="Female" />

                            <img src="/male.jpg"
								className="rounded-full w-13 h-13 active:scale-95 duration-200 transition-all " alt="Male" />
                        </div>
                    </div>
				</div>



			</div>

            {/* Navigation Categories */}
			<div className="container mx-auto px-4 py-3 flex items-center justify-between border-t border-gray-100 hidden md:flex">
				<div className="flex items-center gap-6 overflow-x-hidden whitespace-nowrap pb-1">
					<div className="flex items-center gap-2 font-semibold text-sm cursor-pointer border-r pr-6 border-gray-200">
						<Menu className="h-5 w-5" />
						All Categories
						<ChevronDown className="h-4 w-4 text-gray-500" />
					</div>
					{[
						"Electronics",
						"Fashion",
						"Women",
						"Kids Fashion",
						"Health & Beauty",
						"Pharmacy",
						"Groceries",
						"Luxury Item",
					].map((category) => (
						<a
							key={category}
							href={`/category/${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
							className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">
							{category}
						</a>
					))}
				</div>
				
				<div className="flex items-center gap-4 shrink-0 ml-4">
					<span className="text-sm font-bold text-blue-600 flex items-center gap-1 cursor-pointer">
						<span className="w-2 h-2 rounded-full bg-blue-600"></span>
						Best Deals
					</span>
					<span className="text-sm font-bold text-red-500 flex items-center gap-1 cursor-pointer">
						nexi<span className="text-black">Live</span>
					</span>
				</div>
			</div>

		</header>
	);
};

export default Header;
