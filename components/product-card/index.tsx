"use client";
import Image from "next/image";

import PerfumeImgMob from "@/public/images/image-product-mobile.jpg";
import PerfumeImgDes from "@/public/images/image-product-desktop.jpg";
import CartIcon from "@/public/images/icon-cart.svg";
import Button from "@/components/ui/button";
import { useIsMobile } from "@/hooks/isMobile";

export const ProductCard = () => {
  const isMobile = useIsMobile();
  return (
    <div className="group md:min-h-[456px] bg-white rounded-lg overflow-hidden flex flex-col md:flex-row transition-all duration-300 ease-in drop-shadow-(--shadow) hover:drop-shadow-(--shadow-hover)">
      <div className="md:w-[350px] h-full">
        <Image
          src={isMobile ? PerfumeImgMob : PerfumeImgDes}
          alt="product image: Gabrielle Essence Eau De Parfum"
          className=""
        />
      </div>

      <div className="md:max-w-[350px] flex flex-col p-400 gap-300 items-start justify-center text-grey text-balance">
        {/* product category*/}
        <h2 className="text-4 uppercase transition duration-200 ease-in group-hover:-translate-y-2">
          Perfume
        </h2>
        {/* product name */}
        <h1 className="text-1 text-black transition duration-200 delay-50 ease-in group-hover:-translate-y-2">
          Gabrielle Essence Eau De Parfum
        </h1>
        {/* product description */}
        <p className="text-3 transition duration-200 delay-100 ease-in group-hover:-translate-y-2">
          A floral, solar and voluptuous interpretation composed by Olivier
          Polge, Perfumer-Creator for the House of CHANEL.
        </p>
        <div className="flex items-center gap-200 transition duration-200 delay-150 ease-in group-hover:-translate-y-2">
          {/* product discount price */}
          <p className="text-green-500 text-1">$149.99</p>
          {/* product regular price */}
          <small className="text-grey text-5">$169.99</small>
        </div>
        <div className="m-auto md:m-0 transition duration-200 delay-200 ease-in group-hover:-translate-y-2">
          <Button label={"Add to Cart"} icon={CartIcon} type={"button"} />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
