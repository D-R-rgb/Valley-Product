import { useEffect, useState } from "react";
import "./App.css";
import Home from "./component/home/Home";
import Foother from "./visualcomponent/Foother";
import Header from "./visualcomponent/Header";
import AOS from 'aos'
import 'aos/dist/aos.css'
import { Route, Routes, useLocation } from "react-router-dom";
import { Context } from "./Context";
import Burger from "./visualcomponent/Burger";
import Singin from "./visualcomponent/Singin";
import Products from "./component/products/Products";
import { Product } from "./alllists";
import ShopCart from "./component/products/ShopCart";
import Details from "./component/products/Details";
import { FaLevelDownAlt } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { CgClose } from "react-icons/cg";
import { useMemo } from 'react';
import { BiSolidColor } from "react-icons/bi";
import { FaCheck, FaFilter } from "react-icons/fa";
import { FaAngleUp } from "react-icons/fa6";
import { BsCalendarDateFill } from "react-icons/bs";
import { MdFileDownloadDone, MdOutlinePriceChange } from "react-icons/md";
import { GrPowerReset } from "react-icons/gr";


export default function App() {
  const [bul, setBul] = useState(false)
  const [position, setPosition] = useState(false)
  const [index, setIndex] = useState(false)
  const [bgcolor, setBgcolor] = useState(['https://static.vecteezy.com/system/resources/previews/007/622/546/non_2x/banner-template-design-abstract-black-and-white-geometric-squares-overlapping-layer-on-clean-background-vector.jpg'])
  const [w, setW] = useState(false)
  const [blur, setBlur] = useState(false)
  const [clickbul, setClickbul] = useState(false)
  const [burgerposition, setBurgerposition] = useState(false)
  const [burgerbul, setBurgerbul] = useState(false)
  const [svg, setSvg] = useState(false)
  const [user, setUser] = useState([])
  const [viewed, setViewed] = useState([])
  const [cartbul, setCartbul] = useState(false);
  const [allFiltersbul, setAllFiltersbul] = useState(false);
  const [price, setPrice] = useState(0)
  const [cartPrice, setCartPrice] = useState(0);
  const [itemTotalPric, setItemTotalPrice] = useState(0)
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [inputValue, setInputValue] = useState('guitar');
  const shuffledProducts = useMemo(() => {
    return Product.flatMap(c => c.products).sort(() => Math.random() - 0.5);
  }, [Product]);
  const [reset, setReset] = useState([]);
  const [allfilters, setAllfilters] = useState([])
  const [Productfilter, setProductfilter] = useState(shuffledProducts);
  const [Productsd, setProductsd] = useState(Productfilter);
  const [filters, setFilter] = useState([]);
  const [detailsall, setDetailsall] = useState(false);
  const [scrollTo, setScrollTo] = useState(0);
  const [newStop, setNewStop] = useState(1);
  const [check, setCheck] = useState(false);
  const [specs, setSpecs] = useState([]);
  const [itemsCount, setItemsCount] = useState();
  const [currentProduct, setCurrentProducts] = useState()
  const [productdetails, setProductdetails] = useState(() => {
    const PD = JSON.parse(localStorage.getItem("PD")) || Product[0];
    return PD;
  })
  useEffect(() => {
    localStorage.setItem("PD", JSON.stringify(productdetails));

  }, [productdetails]);
  const [details, setDetails] = useState()

  const [product, setProduct] = useState(() => {
    const savedCart = localStorage.getItem("item");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [cart, setCart] = useState(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    return savedCart;
  });

  const [total, setTotal] = useState(() =>
    cart.reduce((total, item) => total + item.price * item.quantity, 0)
  );
  const [Pricefilter, setPricefilter] = useState({ number1: '', number2: '' });

  useEffect(() => {
    const newTotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(newTotal);
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));

  }, [cart]);

  useEffect(() => {
    setItemsCount(cart.length);
  }, [cart]);


  useEffect(() => {
    const savedPrice = localStorage.getItem("cartprice");
    if (savedPrice) {
      setCartPrice(parseFloat(savedPrice));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("cartprice", cartPrice);
  }, [cartPrice]);

  const favoriteAdding = (item) => setViewed([item, ...viewed])



  const Adding = (item) => {
    if (!cart.some(cartItem => cartItem.id === item.id)) {
      const newSelectedIds = new Set(selectedIds);
      const newItem = { ...item, quantity: 1 };
      const updatedCart = [newItem, ...cart];
      setCart(updatedCart);

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      if (selectedIds.has(item.id)) {
        newSelectedIds.delete(item.id);
      }
      setSelectedIds(newSelectedIds);

      const newPrice = updatedCart.reduce((total, cartItem) => total + cartItem.price * cartItem.quantity, 0);
      setCartPrice(newPrice);
      setPrice(newPrice);

      const remainingIds = updatedCart.map(item => item.id);
      const hasNoSelectedLeft = remainingIds.every(cartId => !newSelectedIds.has(cartId));
      if (hasNoSelectedLeft) {
        setCheck(false);
        setCartPrice(newPrice);
        setPrice(newPrice);
      } else {
        const unselectedItems = updatedCart.filter(cartItem => newSelectedIds.has(cartItem.id));
        const deductedPrice = unselectedItems.reduce((total, cartItem) => total + cartItem.price * cartItem.quantity, 0);
        const finalPrice = newPrice - deductedPrice;

        setCartPrice(finalPrice);
        setPrice(finalPrice);
      }

    }

    localStorage.setItem("cartprice", cartPrice);
  };



  const Removeing = (id) => {
    const productCart = [...Product];
    const Item = productCart.flatMap(company => company.products).sort(() => Math.random() - 0.5).find(item => id === item.id);
    const updatedCart = cart.filter((cartItem) => cartItem.id !== id);
    Item.quantity = 1
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    const newPrice = updatedCart.reduce((total, cartItem) => total + cartItem.price * cartItem.quantity, 0);

    const remainingIds = updatedCart.map(item => item.id);
    const newSelectedIds = new Set(selectedIds);
    const hasNoSelectedLeft = remainingIds.every(cartId => !newSelectedIds.has(cartId));

    if (hasNoSelectedLeft) {
      setCheck(false);
      setCartPrice(newPrice);
      setPrice(newPrice);
    } else {

      const unselectedItems = updatedCart.filter(cartItem => newSelectedIds.has(cartItem.id));


      const deductedPrice = unselectedItems.reduce((total, cartItem) => total + cartItem.price * cartItem.quantity, 0);
      const finalPrice = newPrice - deductedPrice;

      setCartPrice(finalPrice);
      setPrice(finalPrice);
    }
  };

  // $.selectedIds.has(cartItem.id)







  //===============================================================================  ===============   =============   =============   =============

  const updateCart = (id, action) => {
    const updatedCart = [...cart];
    const cartItem = updatedCart.find(item => item.id === id);
    if (!cartItem) return;

    if (action === 'add') {
      cartItem.quantity += 1;
    } else if (action === 'remove' && cartItem.quantity > 0) {
      if (cartItem.quantity === 1) {
        Removeing(id);
        return;
      }
      cartItem.quantity -= 1;



    }

    const newPrice = updatedCart.reduce((total, item) => total + item.price * item.quantity, 0);

    if (!selectedIds.has(cartItem.id)) {
      setCartPrice(newPrice);
      setPrice(newPrice);
    } else {
      setItemTotalPrice(cartItem.price * cartItem.quantity);
      setTotal(newPrice);
    }

    setCart(updatedCart);
  };

  useEffect(() => {
    const updatedCart = [...cart];
    const productCart = [...Product];

    updatedCart.forEach(cartItem => {
      const productItem = productCart.flatMap(company => company.products).find(item => item.id === cartItem.id);

      if (productItem) {
        productItem.quantity = cartItem.quantity;
      }

      if (productdetails && productdetails.id === cartItem.id) {
        setProductdetails(prev => ({ ...prev, quantity: cartItem.quantity }));
      }
    });

    setProduct(productCart);
  }, [cart]);











  const selectAll = () => {
    if (!check) {
      const allIds = new Set(cart.map(item => item.id));
      setSelectedIds(allIds);
      setCartPrice(0);
      setPrice(0);
    } else {
      setSelectedIds(new Set());
      const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);
      setCartPrice(totalPrice);
      setPrice(totalPrice);

    }
  };

  const handleItemSelect = (id) => {
    const item = cart.find(item => item.id === id);
    const itemTotalPrice = item.price * item.quantity;

    const newSelectedIds = new Set(selectedIds);

    if (newSelectedIds.has(id)) {
      newSelectedIds.delete(id);
      setCartPrice((prevPrice) => prevPrice + itemTotalPrice);
    } else {
      newSelectedIds.add(id);
      setCartPrice((prevPrice) => prevPrice - itemTotalPrice);

    }

    setSelectedIds(newSelectedIds);


    if (newSelectedIds.size === 0) {
      setCheck(false);
    }
    else {
      setCheck(true);
    }
  };






  useEffect(() => {
    AOS.init({ duration: 800, offset: 120 })
  }, [])







  // -------------------------------------------------------------details product ----------------------------------------------------------------------

  useEffect(() => {
    const keys = Object.keys(productdetails);
    const index = keys.indexOf('SKU');
    const afterSKU = keys.slice(index + 1).reduce((acc, key) => {
      acc[key] = productdetails[key];
      return acc;
    }, {});

    const specs = Object.entries(afterSKU).map(([key, value], i) => (
      <div className="specs_item_item" key={i} >
        <h6 style={{ '--specs': i }}>{key}<FaLevelDownAlt /></h6>
        <div>
          {typeof value === 'object' && !Array.isArray(value)
            ? Object.entries(value).map(([k, v], j) => (
              <p key={j} style={{ '--specs2': j }}><b>{k}</b> -------- <u>{v}</u></p>
            ))
            : value !== null && value !== undefined && value !== ''
              ? <p >{String(value)}</p>
              : <p><i>Нет данных</i></p>
          }</div>

      </div>
    ));

    setSpecs(specs);
  }, [productdetails]);





  const openSpecs = () => {
    const specs = document.querySelector('.specs');
    const specs_item = document.querySelector('.specs_item');
    const h = document.querySelectorAll('.specs .specs_item_item > h6');
    const h_svg = document.querySelectorAll('.specs .specs_item_item  h6 > svg');
    const specs_item_item = document.querySelectorAll('.specs .specs_item_item > div ');
    const pall = document.querySelectorAll('.specs .specs_item_item p');
    const close_svg = document.querySelector('.des_spec > svg');

    if (!specs || !specs_item) return;

    specs.style.display = 'flex';

    document.body.style.overflow = 'hidden';
    document.body.style.marginRight = '.8vw';
    setTimeout(() => {

      specs.style.background = 'rgba(0, 0, 0, 0.2)';
    }, 200);

    setTimeout(() => {
      specs_item.style.right = '0';
    }, 600);

    setTimeout(() => {
      specs_item.style.clipPath = 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)';
    }, 1000);


    setTimeout(() => {
      h.forEach(el => {
        el.classList.add('sp');
        el.classList.remove('sp-out');
      });
    }, 1200);

    setTimeout(() => {
      specs_item_item.forEach(el => {
        el.style.height = '0px';
        el.style.overflow = 'hidden';
        el.style.transition = 'height 0.3s ease';

        setTimeout(() => {
          const fullHeight = el.scrollHeight + 'px';
          el.style.height = fullHeight;


          el.addEventListener('transitionend', () => {
            el.style.height = 'auto';
          }, { once: true });
        }, 300);
      });
    }, 2400);
    setTimeout(() => {
      specs_item_item.forEach(el => {
        el.style.background = 'rgb(243, 243, 243)';
      });
    }, 3000);
    setTimeout(() => {
      h_svg.forEach(el => {
        el.style.opacity = ' 1'
        el.style.bottom = ' 0'

      });
    }, 3000);
    setTimeout(() => {
      pall.forEach(el => {
        el.style.display = 'flex';
        el.classList.remove('sp-out2');
        el.classList.add('sp2');
      });
    }, 2600);

    setTimeout(() => {
      close_svg.style.scale = '1'
    }, 2400);


  };

  const closeSpecs = () => {
    const specs = document.querySelector('.specs');
    const specs_item = document.querySelector('.specs_item');
    const h = document.querySelectorAll('.specs .specs_item_item > h6');
    const specs_item_item = document.querySelectorAll('.specs .specs_item_item > div');
    const pall = document.querySelectorAll('.specs .specs_item_item p');
    const h_svg = document.querySelectorAll('.specs .specs_item_item h6 > svg');
    const close_svg = document.querySelector('.des_spec > svg');

    if (!specs || !specs_item) return;

    close_svg.style.scale = '0';


    h_svg.forEach(el => {
      el.style.opacity = '0';
      el.style.bottom = '6vw';
    });


    setTimeout(() => {
      h.forEach(el => {
        el.classList.remove('sp');
        el.classList.add('sp-out');
      });
    }, 100);


    pall.forEach(el => {
      el.classList.remove('sp2');
      void el.offsetWidth;
      el.classList.add('sp-out2');

      el.addEventListener('animationend', () => {
        el.style.display = 'none';
      }, { once: true });
    });


    specs_item_item.forEach(el => {
      el.style.background = 'rgba(243, 243, 243, 0)'
    });

    setTimeout(() => {
      specs_item_item.forEach(el => {
        el.style.transition = 'height 0.2s ease';
        el.style.height = el.scrollHeight + 'px';
        void el.offsetHeight;
        el.style.height = '0px';
      });
    }, 400);


    setTimeout(() => {
      specs_item.style.clipPath = '';
      specs_item.style.right = '';
    }, 600);


    setTimeout(() => {
      specs.style.background = 'transparent';
    }, 800);

    setTimeout(() => {
      specs.style.display = 'none';
      document.body.style.marginRight = '0vw';
      document.body.style.overflow = 'auto';
    }, 1000);
  };
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [detailsall]);

  // ----------------------------------------------------------------------------------------------------------------------------





  function getDeliveryDate(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);

    return date.toLocaleString('en-EN', {
      day: 'numeric',
      month: 'long'
    });
  }



  const allProducts = Product.flatMap(company => company.products);

  const result = allProducts.filter(p => {
    const s = inputValue.toLowerCase();
    return (
      (p.name && p.name.toLowerCase().includes(s)) ||
      (p.ProductName && p.ProductName.toLowerCase().includes(s))
    );
  });


  const filteredCompanies = Product.filter(company =>
    company.CompanyName.toLowerCase().includes(inputValue.toLowerCase()) ||
    company.products.some(p =>
      p.name.toLowerCase().includes(inputValue.toLowerCase())
    )
  );

  const companyNames = filteredCompanies.map(c => c.CompanyName);





  const filteredProducts = () => {

    const filter = shuffledProducts.filter(product =>
      product.ProductName.toLowerCase() === inputValue.toLowerCase()
    );

    if (inputValue !== '') {
      // setProductsd(filter)
      setProductfilter(filter);

      const uniqueKeys = [
        ...new Set(
          filter
            .flatMap(product =>
              Object.values(product)
                .filter(v => v && typeof v === 'object' && !Array.isArray(v))
                .flatMap(obj => Object.keys(obj).filter(k => k !== 'Color'))
            )
        )
      ];

      setFilter(uniqueKeys);





    } else {
      setProductfilter(shuffledProducts);
      setFilter([]);
    }
  };






  const findValueByKey = (obj, key) => {
    if (obj == null || typeof obj !== 'object') return undefined;

    if (key in obj) return obj[key];

    for (const value of Object.values(obj)) {
      if (typeof value === 'object') {
        const found = findValueByKey(value, key);
        if (found !== undefined) return found;
      }
    }

    return undefined;
  };



  const fulfilters = (gg, val) => {


    const result = Product.filter(product =>
      product.products.some(item => item.ProductName === inputValue)
    );

    const filt = result.flatMap(company => company.products).filter(product => {
      if (Object.keys(allfilters).length === 0) return true;

      return Object.entries(allfilters).every(([key, values]) => {
        if (key === 'CompanyName') return true;

        const productValue = findValueByKey(product, key);

        if (productValue === undefined) return false;

        const filterValues = Array.isArray(values) ? values : [values];

        return filterValues.some(v =>
          Array.isArray(productValue)
            ? productValue.includes(v)
            : v === productValue
        );
      });
    });

    const min = Pricefilter.number1;
    const max = Pricefilter.number2;

    const filtered = filt.filter(prod => {
      const price = Number(prod.price);
      return (!min || price >= min) && (!max || price <= max);
    });

    if (gg === 'ready') {
      setProductfilter(filtered);
      console.log(Productfilter)

    }


    const hasValue = filtered.some(p => matches(p, val));

    return hasValue;
  };


  const matches = (obj, val) => {
    if (obj === val) return true;
    if (obj && typeof obj === 'object') {
      return Object.values(obj).some(v => matches(v, val));
    }
    return false;
  };





  useEffect(() => {

    if (!Productfilter.length) return;

    setPricefilter({
      number1: Math.min(...Productfilter.map(pr => pr.price)),
      number2: Math.max(...Productfilter.map(pr => pr.price))
    });

  }, [Productfilter]);

  useEffect(() => {
    console.log(allfilters)
  }, [allfilters]);



  const context = {
    bul, setBul,
    position, setPosition,
    bgcolor, setBgcolor,
    index, setIndex,
    w, setW,
    blur, setBlur,
    clickbul, setClickbul,
    burgerposition, setBurgerposition,
    burgerbul, setBurgerbul,
    svg, setSvg,
    user, setUser,
    cart, setCart,
    Adding, cartbul,
    setCartbul, Removeing,
    price, setPrice,
    handleItemSelect, selectAll, updateCart,
    check, setCheck,
    selectedIds, setSelectedIds,
    itemTotalPric, setItemTotalPrice,
    cartPrice, setCartPrice,
    itemsCount, setItemsCount,
    product, setProduct,
    currentProduct, setCurrentProducts,
    total, setTotal,
    details, setDetails,
    productdetails, setProductdetails,
    viewed, setViewed,
    favoriteAdding, specs, setSpecs,
    openSpecs, closeSpecs,
    detailsall, setDetailsall,
    scrollTo, setScrollTo,
    newStop, setNewStop, shuffledProducts,
    getDeliveryDate, inputValue, setInputValue
    , allProducts, companyNames, filteredCompanies, result,
    filteredProducts, filters, setFilter, Productfilter, setProductfilter,
    allfilters, setAllfilters, allFiltersbul, setAllFiltersbul,
    fulfilters, reset, setReset, Pricefilter, setPricefilter, matches, setProductsd, Productsd,
    shuffledProducts


    // allfiltersF

  }








  return (
    <Context.Provider value={context} >
      <div className="App" style={{ overflow: !bul }}>
        <Header />
        <Routes>
          <Route path="/Details" element={<Details />}></Route>
          <Route path="/" element={<Home />}></Route>
          <Route path="/Signin" element={<Singin />}></Route>
          <Route path="/Products" element={<Products />}></Route>
          <Route path="/ShopCart" element={<ShopCart />}></Route>

        </Routes>

        <Foother />
        <div className="loader"></div>
        <div className="background" style={{ background: `linear-gradient(to left,rgba(0, 0, 0, 0.57),  rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.49), rgba(0, 0, 0, 0.55), black), url(${bgcolor}) no-repeat center  / cover` }}></div>
        <Burger />


        <div className='specs' >

          <div className="specs_item">
            <div className='des_spec' >
              <h3>Specifications and description</h3>
              <CgClose onClick={() => {
                closeSpecs()
              }} />
            </div>
            <div className='detailsall2'>
              {specs}
            </div>
            <div className='purchaseButtonscont'>
              <p>{productdetails.price}.$</p>
              <div className='purchaseButtons_item'>
                <button>Buy</button>
                <div className='add_details_button' onClick={() => { Adding(productdetails); }} style={{}}>
                  <FaCartShopping style={{ top: cart.some(item => item.id === productdetails.id) ? '-100%' : '' }} />
                  <div className='details_quantity' style={{ opacity: !cart.some(item => item.id === productdetails.id) ? '0' : '' }}>
                    <button style={{ left: !cart.some(item => item.id === productdetails.id) ? '-2vw' : '' }} onClick={() => {
                      updateCart(productdetails.id, 'remove');

                    }}>-</button>
                    <h3 style={{ top: cart.some(item => item.id === productdetails.id) ? '.4vw' : '' }}>{productdetails.quantity}</h3>
                    <button style={{ right: !cart.some(item => item.id === productdetails.id) ? '-2vw' : '' }} onClick={() => {
                      updateCart(productdetails.id, 'add');
                    }} disabled={productdetails.quantity === 10}>+</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>




        <div className='filter_cont' style={{ display: !allFiltersbul ? 'none' : 'block' }} >
          <div className="filter_cont_child" >
            <div className='filter_all'>


              <div className='filter_all_Price ' >
                <span><MdOutlinePriceChange />Price</span>
                <div className='filter_all_Price_item'>
                  <div className="from_to" >
                    <span>from</span>
                    <span>to</span>
                  </div>
                  <div className='input_from_to'>
                    <input type="text" />
                    <input type="text" />
                  </div>
                  <div className='reset_done'>
                    <button><GrPowerReset />reset</button>
                    <button><MdFileDownloadDone />done</button>
                  </div>
                </div>
              </div>

              <div className="filter_all_color"  >
                <span ><BiSolidColor />color</span>

                <div className="filter_all_color_item">
                  {inputValue === ''
                    ? ''
                    : Object.entries(
                      result.reduce((acc, item) => {
                        const color = item.mainInfo?.Color; // берём цвет
                        if (!color) return acc; // пропускаем, если цвета нет
                        acc[color] = (acc[color] || 0) + 1;
                        return acc;
                      }, {})
                    ).map(([color, count]) => (
                  <div className='color_cont' key={color}>
                    <div className='color_item'>
                      <div className='addcolor' style={{
                        border: Productsd?.some(p => matches(p, color))
                          ? '0.15vw solid green'
                          : '0.15vw solid red'
                      }} ><FaCheck /></div>
                      <div className='color' style={{ background: color }}></div>
                      <p> {color}</p>
                    </div>
                    {count}
                  </div>
                  ))
                  }
                </div>

              </div>

              <div className=' filter_all_company'> <span><FaFilter />company</span><div className='filter_all_company_item '>{inputValue === '' ? '' : companyNames.map((item, index) => {
                return <span key={index}><div disabled={!fulfilters(null, item)} className='addcolor' style={{
                  border: fulfilters(null, item)
                    ? '0.15vw solid green'
                    : '0.15vw solid red'
                }}><FaCheck /></div> <p>{item}</p></span>
              })}</div></div>

              <div className='filter_all_delivery'><span> <BsCalendarDateFill />delivery date</span><div className='filter_all_delivery_item' >
                {inputValue === '' ? '' : [...new Set(result.map(item => item.Date))].map(date => (
                  <span key={date}>   <button disabled={!fulfilters(null, date)} className='addcolor' style={{
                    border: fulfilters(null, date)
                      ? '0.15vw solid green'
                      : '0.15vw solid red'
                  }} onClick={() => {
                    // setProductsd(filtered)
                    // setProductfilter(filtered);
                    fulfilters()

                    setAllfilters(prev => ({
                      ...prev,
                      Date: prev.Date?.includes(date)
                        ? prev.Date
                        : [...(prev.Date || []), date]
                    }));


                  }}><FaCheck /></button> {getDeliveryDate(date)}</span>
                ))}
              </div></div>




              {filters.map((item, index) => {
                return (
                  <div key={index} className="filte_all_filters">
                    <span>{item}</span>
                    <div className="filter_values_item">
                      {shuffledProducts.filter(product => product.ProductName.toLowerCase() === inputValue.toLowerCase())
                        .flatMap(product => Object.values(product).filter(v => v && typeof v === 'object' && !Array.isArray(v)).map(obj => obj[item]).filter(v => v !== undefined)
                        )
                        .filter((v, i, arr) => arr.indexOf(v) === i)
                        .map((val, i) => (

                          <span key={i}>   <button disabled={!fulfilters(null, val)} className='addcolor' style={{
                            border: fulfilters(null, val)
                              ? '0.15vw solid green'
                              : '0.15vw solid red'
                          }} onClick={() => {
                            fulfilters(val)
                            setAllfilters(prev => ({
                              ...prev,
                              [item]: prev[item]?.includes(val)
                                ? prev[item]
                                : [...(prev[item] || []), val]
                            }));

                          }}><FaCheck /></button><p>{val}</p></span>
                        ))}
                    </div>
                  </div>
                );
              })}



            </div>
            <div className='filter_buttons'>
              <button onClick={() => {
                setAllFiltersbul(!allFiltersbul)
              }}><GrPowerReset />Reset</button>
              <button onClick={() => {
                fulfilters('ready', null)
              }}>Apply</button>

            </div>
          </div>

        </div>



      </div>
    </Context.Provider>
  );

}


