import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/slices/cartSlice";
import { toast } from "react-toastify";

const OptionsSelector = ({ products }) => {
  const [activeOption, setActiveOption] = useState(0);

  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedVariants, setSelectedVariants] = useState({});

  const [selectedSize, setSelectedSize] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);
  // Auto-select the first size of the selected variant
  useEffect(() => {
    const activeProduct = products?.[activeOption];
    const sizes = activeProduct?.variants?.[selectedVariant]?.sizes;
    if (sizes && sizes.length > 0) {
      setSelectedSize(sizes[0].size);
    } else {
      setSelectedSize(null);
    }
  }, [activeOption, selectedVariant, products]);
  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  console.log(products);

  // Slice products for mobile
  const displayedProducts = isMobile ? products?.slice(0, 3) : products;

  // Assign numeric IDs for internal logic
  const productsWithId = displayedProducts?.map((product, index) => ({
    ...product,
    id: index,
  }));

  const handleOptionClick = (optionId) => {
    setActiveOption(optionId);
  };

  const styles = `

    
    .options-container {
      display: flex;
      flex-direction: row;
      justify-content: start;
      align-items: center;
      font-family: 'Roboto', sans-serif;
      transition: 0.25s;
    

    }
    
    .options-wrapper {
      display: flex;
      flex-direction: row;
      align-items: stretch;
      overflow: hidden;
      min-width: 600px;
      max-width: 900px;
      width: calc(100%);
      height: 500px;
    }
    
    .option-item {
      position: relative;
      overflow: hidden;
      min-width: 60px;
   
      background-size: auto 120%;
      background-position: center;
      cursor: pointer;
      transition: 0.5s cubic-bezier(0.05, 0.61, 0.41, 0.95);
      border-radius: 30px;
      flex-grow: 1;
    }
    
    .option-item.active {
      flex-grow: 10000;
      transform: scale(1);
      max-width: 600px;
      margin: 0px;
      border-radius: 40px;
      background-size: auto 100%;
    }
    
    .option-item.active .option-shadow {
      box-shadow: none;
    }
    
    .option-item:not(.active) .option-shadow {
      bottom: -40px;
      box-shadow: none;
    }
    
    .option-item.active .option-label {
      bottom: 20px;
      left: 20px;
    }
    
    .option-item:not(.active) .option-label {
      bottom: 10px;
      left: 10px;
    }
    
    .option-item.active .option-info > div {
      left: 0px;
      opacity: 1;
    }
    
    .option-item:not(.active) .option-info > div {
      left: 20px;
      opacity: 0;
    }
    
    .option-shadow {
      position: absolute;
      bottom: 0px;
      left: 0px;
      right: 0px;
      height: 120px;
      transition: 0.5s cubic-bezier(0.05, 0.61, 0.41, 0.95);
    }
    
    .option-label {
      display: flex;
      position: absolute;
      right: 0px;
      height: 40px;
      transition: 0.5s cubic-bezier(0.05, 0.61, 0.41, 0.95);
    }
    
    .option-icon {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      min-width: 40px;
      max-width: 40px;
      height: 40px;
      border-radius: 100%;
      background-color: white;
    }
    
    .option-info {
      display: flex;
      flex-direction: column;
      justify-content: center;
      margin-left: 10px;
      color: white;
      white-space: pre;
      width: 100%;
    }
    
    .option-info > div {
      position: relative;
      transition: 0.5s cubic-bezier(0.05, 0.61, 0.41, 0.95), opacity 0.5s ease-out;
    }
    
    .option-main {
      font-weight: bold;
      font-size: 1.2rem;
    }
    
    .option-sub {
      transition-delay: 0.1s;
    }
    
    .inactive-options {
      display: none;
    }
    
  
    
   
    
   
  `;
  const handleAddToCart = (product) => {
    const variant = product.variants[selectedVariant];
    const sizeObj = variant?.sizes?.find((s) => s.size === selectedSize);

    const stock = sizeObj?.stock || 0;

    if (!selectedSize) {
      return toast.error("Please select a size", { position: "top-center" });
    }

    if (stock === 0) {
      return toast.error("Out of stock", { position: "top-center" });
    }

    const productInCart = cartItems.find(
      (p) => p._id === product._id && p.variantId === variant._id && p.variantSize === selectedSize
    );

    if (productInCart && productInCart.qty >= stock) {
      return toast.error("You can't add more", { position: "top-center" });
    }

    dispatch(
      addToCart({
        ...product,
        variantId: variant._id,
        variantColor: variant.color,
        variantSize: selectedSize,
        variantImage: variant.images?.[0]?.url || null,
        stock,
        qty: 1, // default add 1
      })
    );

    toast.success(`${product.name} (${variant.color}, ${selectedSize}) added to cart`, {
      position: "top-center",
    });
  };

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap"
        rel="stylesheet"
      />

      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <div className="options-container ">
        <div className="options-wrapper px-20 md:px-0">
          {productsWithId?.map((option) => (
            <div
              key={option.id}
              className={`relative m-[5px] md:m-[10px] option-item ${
                activeOption === option.id ? "active" : ""
              }`}
              style={{
                backgroundImage: `url(${
                  option.variants[selectedVariant]?.images?.[0]?.url || option?.image[0]?.url
                })`,
                backgroundSize: "cover",
                // "--defaultBackground": option.defaultColor,
              }}
              onClick={() => handleOptionClick(option.id)}>
              <div className="option-shadow"></div>

              <div className="option-label">
                <div className="option-info ">
                  <div className="flex justify-between items-center ">
                    <div>
                      <div className="option-main ">{option?.name}</div>
                      <div className="option-sub font-bold">{option?.price?.toFixed(3)} KD</div>
                    </div>
                    <button
                      onClick={() => handleAddToCart(option)}
                      className="option-sub bg-black text-white px-3 py-2 rounded-full mr-5 shadow-[0_0px_5px_black] hover:opacity-80">
                      Add To Cart
                    </button>
                  </div>
                </div>
              </div>
              {activeOption === option.id && option.variants.length > 0 && (
                <div className={`absolute top-5 left-5 md:top-10 md:left-10 flex gap-2`}>
                  <div className="flex flex-col gap-2">
                    {option.variants.map((variant, vIndex) => (
                      <div
                        key={vIndex}
                        className={`relative w-8 h-8 rounded-full cursor-pointer flex items-center justify-center 
                      `}
                        style={{ backgroundColor: variant.color }}
                        onClick={() => {
                          setSelectedVariant(vIndex);
                          setSelectedSize(null); // reset size when switching color
                        }}>
                        {selectedVariant === vIndex && (
                          <i className="fas fa-check text-white text-xs drop-shadow-md"></i>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className=" flex flex-col gap-2">
                    {option.variants[selectedVariant]?.sizes?.map((sizeObj, sIndex) => (
                      <button
                        key={sIndex}
                        onClick={() => setSelectedSize(sizeObj.size)}
                        disabled={sizeObj.stock <= 0}
                        className={`w-8 h-8 rounded-full border text-sm ${
                          selectedSize === sizeObj.size
                            ? "bg-black text-white border-black"
                            : "bg-white text-black border-gray-400"
                        } ${
                          sizeObj.stock <= 0 ? "opacity-40 cursor-not-allowed" : "cursor-pointer"
                        }`}>
                        {sizeObj.size}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default OptionsSelector;
