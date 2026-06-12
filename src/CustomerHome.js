import React, {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  useNavigate,
} from "react-router-dom";

import axios from "axios";

const BASE_URL = "http://localhost:8081";


export default function CustomerHome() {

  const navigate = useNavigate();
  const [selectedShop, setSelectedShop] =
  useState(null);

const [barbers, setBarbers] =
  useState([]);

const [selectedBarber, setSelectedBarber] =
  useState(null);

const [slots, setSlots] =
  useState([]);

// const [bookingDate, setBookingDate] =
//   useState("");

const [paymentType, setPaymentType] =
  useState("COD");

const [amount, setAmount] =
  useState(1);

  const profileRef = useRef(null);

  const [activeSlide, setActiveSlide] =
    useState(0);

  // SEARCH
  const [search, setSearch] =
    useState("");
  const [searchLoading, setSearchLoading] =
    useState(false);  

  const [suggestions, setSuggestions] =
    useState([]);

  const [userLocation, setUserLocation] =
    useState({
      latitude: null,
      longitude: null,
    });
    const [selectedSalon, setSelectedSalon] =
    useState(null);

  
  const [showSalonModal, setShowSalonModal] =
    useState(false);
  const [selectedBooking, setSelectedBooking] =
    useState(null);  
    const  openSalonDetails =
  (salon) => {

    setSelectedSalon(salon);

    setShowSalonModal(true);

    setSelectedService("");

    setSelectedSlot(null);
  };
    

  
    const [selectedDate, setSelectedDate] =
  useState("");

const [customerBookings, setCustomerBookings] =
  useState([]);

const [bookingLoading, setBookingLoading] =
  useState(false);
  const [selectedService, setSelectedService] =
    useState("");
  
    const [selectedSlot, setSelectedSlot] =
    useState(null); 

  // PROFILE
  const [showProfile, setShowProfile] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const [editMode, setEditMode] =
    useState(false);

  const [user, setUser] =
    useState(null);

  const [topRatedBarbers, setTopRatedBarbers] =
    useState([]);  
  const [shopRatings, setShopRatings] =
    useState({});  
  const [showBookingModal, setShowBookingModal] =
    useState(false);  
    
   

  const [editForm, setEditForm] =
    useState({
      userName: "",
      emailId: "",
      mobileNumber: "",
    });
    

  // FEATURED CARDS
  const featured = [
    {
      title: "Flat 20% off",
      subtitle: "On Haircut & Beard",
    },
    {
      title: "Premium Facial",
      subtitle: "Glow like a pro ✨",
    },
    {
      title: "Ladies Special",
      subtitle: "Hair Spa + Styling",
    },
  ];

  

  // SERVICES
  const services = [
    "Haircut",
    "Shave",
    "Beard Trim",
    "Facial",
    "Hair Color",
    "Hair Spa",
  ];

  {/* MY BOOKINGS */}


  

  // AUTO SLIDER
  useEffect(() => {

    const interval = setInterval(() => {

      setActiveSlide((prev) =>
        (prev + 1) % featured.length
      );

    }, 3000);

    return () =>
      clearInterval(interval);

  }, [featured.length]);

  // FETCH PROFILE
  useEffect(() => {

    fetchProfile();
    fetchCustomerBookings();

  }, []);

  const fetchCustomerBookings =
  async () => {

    try {

      const response =
        await axios.get(
          `http://localhost:8081/api/bookings/customer`,
          {
            params: {
              email:
                localStorage.getItem(
                  "emailId"
                ),
            },
          }
        );

      setCustomerBookings(
        response.data
      );

    } catch (error) {

      console.error(error);
    }
};



const fetchBarbers =
  async (
    shopId,
    service
  ) => {

    try {

      const response =
        await fetch(

`${BASE_URL}/api/barbers/service?shopId=${shopId}&specialization=${service}`

        );

      const data =
        await response.json();

      console.log(data);

      setBarbers(data);

    } catch (error) {

      console.log(error);
    }
  };


  const fetchSlots =
  async (
    barberId,
    date
  ) => {

    try {

const response = await fetch(

  `${BASE_URL}/api/barber-slots/available?shopId=${selectedSalon.shopId}&barberId=${selectedBarber.id}&date=${selectedDate}`
  
  );

      const data =
        await response.json();

        console.log(
          "AVAILABLE SLOTS:",
          JSON.stringify(data)
        );

      setSlots(data);
      if (data.length > 0) {

        setSelectedSlot(
          data[0].slotTime
        );
      }

    } catch (error) {

      console.log(error);
    }
  };
  
  
  // const createBooking =
  // async () => {

  //   try {

  //     const payload = {

  //       userId:
  //         localStorage.getItem(
  //           "userId"
  //         ),

  //       customerName:
  //         localStorage.getItem(
  //           "userName"
  //         ),

  //       customerEmail:
  //         localStorage.getItem(
  //           "emailId"
  //         ),

  //       shopId:
  //         selectedShop.shopId,

  //       shopName:
  //         selectedShop.shopName,

  //       barberId:
  //         selectedBarber.id,

  //       barberName:
  //         selectedBarber.name,

  //       serviceType:
  //         selectedService,

  //       selectedSlot,

  //       bookingDate: selectedDate,

  //       amount,

  //       paymentType
  //     };

  //     console.log(payload);

  //     const response =
  //       await fetch(

  //         `${BASE_URL}/api/bookings`,

  //         {
  //           method: "POST",

  //           headers: {
  //             "Content-Type":
  //             "application/json"
  //           },

  //           body:
  //             JSON.stringify(
  //               payload
  //             )
  //         }
  //       );

  //     if (response.ok) {

  //       alert(
  //         "Booking Request Sent"
  //       );

  //     }

  //   } catch (error) {

  //     console.log(error);
  //   }
  // };  


  const createBooking =
async () => {

  try {

    setBookingLoading(true);

    // =========================
    // BOOKING PAYLOAD
    // =========================

    const bookingPayload = {

      userId:
        localStorage.getItem(
          "userId"
        ),

      customerName:
        localStorage.getItem(
          "userName"
        ),

      customerEmail:
        localStorage.getItem(
          "emailId"
        ),

      shopId:
        selectedShop.shopId,

      shopName:
        selectedShop.shopName,

      barberId:
        selectedBarber.id,

      barberName:
        selectedBarber.name,

      serviceType:
        selectedService,

        selectedSlot:
        typeof selectedSlot === "object"
      
          ? selectedSlot.slotTime
      
          : selectedSlot,

      bookingDate:
        selectedDate,

      amount,

      paymentType
    };

    console.log(
      "BOOKING PAYLOAD",
      bookingPayload
    );

    // =========================
    // COD FLOW
    // =========================

    if (
      paymentType === "COD"
    ) {

      const bookingResponse =
        await fetch(

          `${BASE_URL}/api/bookings`,

          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body:
              JSON.stringify(
                bookingPayload
              )
          }
        );

      if (
        bookingResponse.ok
      ) {

        alert(
          "Booking Created Successfully"
        );

        setShowSalonModal(
          false
        );
      }

      return;
    }

    // =========================
    // ONLINE PAYMENT FLOW
    // =========================

    // STEP 1
    // CREATE BOOKING FIRST

    const bookingResponse =
      await fetch(

        `${BASE_URL}/api/bookings`,

        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body:
            JSON.stringify(
              bookingPayload
            )
        }
      );

    const bookingData =
      await bookingResponse.json();

    console.log(
      "BOOKING CREATED",
      bookingData
    );

    // STEP 2
    // CREATE RAZORPAY ORDER

    const orderResponse =
      await fetch(

`${BASE_URL}/api/payments/create-order`,

        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body:
            JSON.stringify({

              bookingId:
                bookingData.bookingId,

              userId:
                bookingPayload.userId,

              amount
            })
        }
      );

    const orderData =
      await orderResponse.json();

    console.log(
      "ORDER DATA",
      orderData
    );

    // STEP 3
    // OPEN RAZORPAY
    if (!window.Razorpay) {

      alert(
        "Razorpay SDK failed to load"
      );
    
      return;
    }

    const options = {

      key:
        "rzp_test_Ss7kQmi4F6Om5F",

      amount:
        orderData.amount,

      currency:
        "INR",

      name:
        "Baba Booking",

      description:
        "Salon Booking Payment",

      order_id:
        orderData.id,

      handler:
        async function (
          response
        ) {

          console.log(
            "PAYMENT SUCCESS",
            response
          );

          // =====================
          // VERIFY PAYMENT
          // =====================

          await fetch(

`${BASE_URL}/api/payments/verify`,

            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json"
              },

              body:
                JSON.stringify({

                  razorpayOrderId:
                    response.razorpay_order_id,

                  razorpayPaymentId:
                    response.razorpay_payment_id,

                  razorpaySignature:
                    response.razorpay_signature,

                  bookingId:
                    bookingData.bookingId
                })
            }
          );

          alert(
            "Payment Successful"
          );

          setShowSalonModal(
            false
          );
        },

      prefill: {

        name:
          localStorage.getItem(
            "userName"
          ),

        email:
          localStorage.getItem(
            "emailId"
          ),

        contact:
          localStorage.getItem(
            "mobileNumber"
          )
      },

      theme: {
        color:
          "#9333EA"
      },
      config: {

        display: {
    
          blocks: {
    
            upi: {
    
              name:
                "Pay Using UPI",
    
              instruments: [
    
                {
                  method: "upi"
                }
              ]
            },
    
            cards: {
    
              name:
                "Pay Using Card",
    
              instruments: [
    
                {
                  method: "card"
                }
              ]
            }
          },
    
          sequence: [
            "block.upi",
            "block.cards"
          ],
    
          preferences: {
    
            show_default_blocks: true
          }
        }
      },
    
      
      
    };

    const razorpay =
      new window.Razorpay(
        options
      );

    razorpay.open();

  } catch (error) {

    console.log(error);

    alert(
      "Payment Failed"
    );

  } finally {

    setBookingLoading(
      false
    );
  }
};

const fetchLatestBooking = async (
  bookingId
) => {

  try {

    const response =
      await axios.get(
        `${BASE_URL}/api/bookings/${bookingId}`
      );

    setSelectedBooking(
      response.data
    );

  } catch (error) {

    console.error(error);
  }
};

  // GET USER LOCATION

  // useEffect(() => {

  //   const latitude = 25.6739;
  //   const longitude = 83.8246;
  
  //   setUserLocation({
  //     latitude,
  //     longitude,
  //   });
  
  //   fetchTopRatedBarbers(
  //     latitude,
  //     longitude
  //   );
  
  // }, []);

  useEffect(() => {

    // BROWSER GEOLOCATION
    if (navigator.geolocation) {
  
      navigator.geolocation.getCurrentPosition(
  
        // SUCCESS
        (position) => {
  
          const latitude =
            position.coords.latitude;
  
          const longitude =
            position.coords.longitude;
  
          console.log(
            "USER LOCATION:",
            latitude,
            longitude
          );
  
          setUserLocation({
            latitude,
            longitude,
          });
  
          fetchTopRatedBarbers(
            latitude,
            longitude
          );
        },
  
        // ERROR / PERMISSION DENIED
        (error) => {
  
          console.error(
            "Location permission denied",
            error
          );
  
          // FALLBACK LOCATION
          const fallbackLat = 25.6739;
          const fallbackLon = 83.8246;
  
          setUserLocation({
            latitude: fallbackLat,
            longitude: fallbackLon,
          });
  
          fetchTopRatedBarbers(
            fallbackLat,
            fallbackLon
          );
        },
  
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        }
      );
  
    } else {
  
      console.log(
        "Geolocation not supported"
      );
  
      // FINAL FALLBACK
      fetchTopRatedBarbers(
        25.6739,
        83.8246
      );
    }
  
  }, []);


  useEffect(() => {

    const script =
      document.createElement("script");
  
    script.src =
      "https://checkout.razorpay.com/v1/checkout.js";
  
    script.async = true;
  
    document.body.appendChild(script);
  
  }, []);



  const fetchTopRatedBarbers =
  async (lat, lon) => {

    try {

      const response =
        await fetch(

          `${BASE_URL}/api/shops/top-rated?latitude=${lat}&longitude=${lon}`

        );

      const data =
        await response.json();

      console.log(
        "TOP BARBERS",
        data
      );

      setTopRatedBarbers(data);
      data.forEach((shop) => {

        fetchShopAverageRating(
          shop.shopId
        );
      
      });

    } catch (error) {

      console.error(error);
    }
};

const fetchShopAverageRating =
async (shopId) => {

  try {

    const response =
      await fetch(

`${BASE_URL}/api/ratings/shop-average?shopId=${shopId}`

      );

    const data =
      await response.json();

    setShopRatings(prev => ({
      ...prev,
      [shopId]: data
    }));

  } catch (error) {

    console.log(error);
  }
};



  // CLOSE PROFILE POPUP
  useEffect(() => {

    const handleClickOutside = (
      event
    ) => {

      if (
        profileRef.current &&
        !profileRef.current.contains(
          event.target
        )
      ) {
        setShowProfile(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };

  }, []);

const handleBooking = async () => {

  try {

    setBookingLoading(true);

    const payload = {

      userId: 1,
    
      customerName:
        localStorage.getItem("userName"),
    
      customerEmail:
        localStorage.getItem("emailId"),
    
      shopId:
        selectedSalon.shopId,
    
      shopName:
        selectedSalon.shopName,
    
      serviceType:
        selectedService.trim(),
    
      selectedSlot:
        selectedSlot.trim(),
    
      bookingDate:
        selectedDate,
    };

    console.log(
      "BOOKING PAYLOAD",
      payload
    );
    await axios.post(
      `${BASE_URL}/api/bookings`,
      payload
    );

    alert(
      "Booking Request Sent Successfully"
    );

    setShowSalonModal(false);

    fetchCustomerBookings();

  } catch (error) {

    console.error(error);
    console.log(error);

console.log(
  error.response
);

console.log(
  error.response?.data
);

alert(
  JSON.stringify(
    error.response?.data
  )
);

  } finally {

    setBookingLoading(false);
  }
};

  // FETCH PROFILE API
  const fetchProfile = async () => {

    try {

      setLoading(true);

      const response =
        await axios.get(
          `${BASE_URL}/role/profile`,
          {
            params: {
              emailId:
                localStorage.getItem(
                  "emailId"
                ),
            },
          }
        );

      setUser(response.data);

      setEditForm({
        userName:
          response.data.userName || "",

        emailId:
          response.data.emailId || "",

        mobileNumber:
          response.data.mobileNumber || "",
      });

    } catch (error) {

      console.error(
        "Failed To Fetch Profile",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setEditForm({
      ...editForm,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleServiceClick =
  async (service) => {

    setSearch(service);

    try {

      setSearchLoading(true);

      const response =
        await axios.get(
          `${BASE_URL}/api/shops/search`,
          {
            params: {
              keyword: service,

              latitude:
                userLocation.latitude,

              longitude:
                userLocation.longitude,
            },
          }
        );

      setSuggestions(
        response.data
      );

    } catch (error) {

      console.error(error);

    } finally {

      setSearchLoading(false);
    }
};

  // UPDATE PROFILE
  const handleProfileUpdate =
    async () => {

      try {

        const response =
          await axios.put(
            `${BASE_URL}/role/updateRole`,
            {
              ...user,

              userName:
                editForm.userName,

              emailId:
                editForm.emailId,

              mobileNumber:
                editForm.mobileNumber,
            }
          );

        setUser(response.data);

        setEditMode(false);

        alert(
          "Profile Updated Successfully"
        );

      } catch (error) {

        console.error(error);

        alert(
          "Failed To Update Profile"
        );
      }
    };

  // LOGOUT
  const handleLogout = () => {

    localStorage.clear();

    navigate("/");
  };

  // USER INITIAL
  const getInitial = () => {

    if (!user?.userName)
      return "K";

    return user.userName
      .charAt(0)
      .toUpperCase();
  };

  const handleSearch = async (
    value
  ) => {
  
    setSearch(value);
  
    if (!value.trim()) {
  
      setSuggestions([]);
  
      return;
    }
  
    try {
  
      setSearchLoading(true);
  
      const response =
        await axios.get(
          `${BASE_URL}/api/shops/search`,
          {
            params: {
              keyword: value,
  
              latitude:
                userLocation.latitude,
  
              longitude:
                userLocation.longitude,
            },
          }
        );
  
      setSuggestions(
        response.data
      );
  
    } catch (error) {
  
      console.error(
        "Search failed",
        error
      );
  
    } finally {
  
      setSearchLoading(false);
    }
  };


  return (

    <div className="min-h-screen bg-gray-100 pb-24">

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white shadow-sm">

        <div className="flex justify-between items-center px-5 py-4 relative">

          <div className="flex gap-3">

            <button className="bg-purple-500 text-white px-5 py-2 rounded-xl font-medium shadow hover:bg-purple-600 transition">
              Book Now
            </button>

            <button className="bg-gray-200 text-gray-700 px-5 py-2 rounded-xl font-medium hover:bg-gray-300 transition">
              Book Later
            </button>

          </div>

          {/* PROFILE */}
          <div
            ref={profileRef}
            className="relative"
          >

            <motion.button
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={() =>
                setShowProfile(
                  !showProfile
                )
              }
              className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold shadow-md"
            >
              {getInitial()}
            </motion.button>

            {/* PROFILE POPUP */}
            <AnimatePresence>

              {showProfile && (

                <motion.div
                  initial={{
                    opacity: 0,
                    y: -10,
                    scale: 0.95,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: -10,
                    scale: 0.95,
                  }}
                  className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 z-50"
                >

                  {loading ? (

                    <div className="space-y-3">

                      <div className="h-4 bg-gray-200 rounded animate-pulse" />

                      <div className="h-4 bg-gray-200 rounded animate-pulse" />

                      <div className="h-4 bg-gray-200 rounded animate-pulse" />

                    </div>

                  ) : (

                    <>
                      <div className="flex items-center gap-4">

                        <div className="w-16 h-16 rounded-full bg-purple-500 flex items-center justify-center text-white text-2xl font-bold">
                          {getInitial()}
                        </div>

                        <div className="flex-1">

                          {
                            editMode ? (

                              <input
                                type="text"
                                name="userName"
                                value={
                                  editForm.userName
                                }
                                onChange={
                                  handleChange
                                }
                                className="w-full border border-gray-300 rounded-lg p-2"
                              />

                            ) : (

                              <h2 className="font-bold text-lg">
                                {
                                  user?.userName
                                }
                              </h2>

                            )
                          }

                        </div>

                      </div>

                      {/* EMAIL */}
                      <div className="mt-5">

                        <p className="text-xs text-gray-400 uppercase mb-1">
                          Email
                        </p>

                        {
                          editMode ? (

                            <input
                              type="email"
                              name="emailId"
                              value={
                                editForm.emailId
                              }
                              onChange={
                                handleChange
                              }
                              className="w-full border border-gray-300 rounded-lg p-2"
                            />

                          ) : (

                            <p className="font-medium break-all">
                              {
                                user?.emailId
                              }
                            </p>

                          )
                        }

                      </div>

                      {/* MOBILE */}
                      <div className="mt-4">

                        <p className="text-xs text-gray-400 uppercase mb-1">
                          Mobile
                        </p>

                        {
                          editMode ? (

                            <input
                              type="text"
                              name="mobileNumber"
                              value={
                                editForm.mobileNumber
                              }
                              onChange={
                                handleChange
                              }
                              className="w-full border border-gray-300 rounded-lg p-2"
                            />

                          ) : (

                            <p className="font-medium">
                              {
                                user?.mobileNumber
                              }
                            </p>

                          )
                        }

                      </div>

                      {/* BUTTONS */}
                      <div className="mt-6 space-y-3">

                        {
                          editMode ? (

                            <button
                              onClick={
                                handleProfileUpdate
                              }
                              className="w-full bg-green-500 hover:bg-green-600 transition text-white py-3 rounded-xl font-semibold"
                            >
                              Save Profile
                            </button>

                          ) : (

                            <button
                              onClick={() =>
                                setEditMode(
                                  true
                                )
                              }
                              className="w-full bg-purple-500 hover:bg-purple-600 transition text-white py-3 rounded-xl font-semibold"
                            >
                              Edit Profile
                            </button>

                          )
                        }

                        <button
                          onClick={
                            handleLogout
                          }
                          className="w-full bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-xl font-semibold"
                        >
                          Logout
                        </button>

                      </div>

                    </>

                  )}

                </motion.div>

              )}

            </AnimatePresence>

          </div>

        </div>

      </header>

      {/* SEARCH */}
      {/* SEARCH */}
<section className="p-4">

<div className="relative">

  <motion.input
    whileFocus={{
      scale: 1.01,
    }}
    type="text"
    value={search}
    onChange={(e) =>
      handleSearch(
        e.target.value
      )
    }
    placeholder="Search haircut, shave, spa, salon..."
    className="w-full p-4 rounded-2xl shadow-sm bg-white outline-none border border-gray-200 focus:border-purple-400"
  />

  {/* SEARCH LOADER */}
  {
    searchLoading && (

      <div className="absolute right-4 top-4">

        <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />

      </div>

    )
  }

  {/* AUTOCOMPLETE DROPDOWN */}
  {
    suggestions.length > 0 && (

      <motion.div
        initial={{
          opacity: 0,
          y: -10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50 max-h-96 overflow-y-auto"
      >

        {
          suggestions.map(
            (
              salon
            ) => (

              <motion.div
                whileHover={{
                  backgroundColor:
                    "#f5f5f5",
                }}
                // key={
                //   salon.shopId
                // }
                key={salon.shopId}
                onClick={() =>
                openSalonDetails(salon)
                }
                className="p-4 border-b border-gray-100 cursor-pointer transition"
              >

                <div className="flex justify-between items-start">

                  <div className="flex-1">

                    {/* SHOP NAME */}
                    <h3 className="font-bold text-gray-800 text-base">
                      {
                        salon.shopName
                      }
                    </h3>

                    {/* SERVICES */}
                    {/* DATE */}
                    <p className="text-sm text-gray-500 mt-1">
                      {
                        salon.services
                      }
                    </p>

                    {/* ADDRESS */}
                    <p className="text-xs text-gray-400 mt-1">
                      {
                        salon.address
                      }
                    </p>

                  </div>

                  <div className="text-right ml-4">

                    {/* DISTANCE */}
                    {
                      salon.distance !==
                        undefined && (

                        <p className="text-purple-600 text-sm font-semibold">
                          {
                            salon.distance?.toFixed(
                              1
                            )
                          }{" "}
                          km
                        </p>

                      )
                    }

                    {/* RATING */}
                    <p className="text-yellow-500 text-xs mt-1">
                      ⭐{" "}
                      {
                        salon.rating ||
                        4.5
                      }
                    </p>

                  </div>

                </div>

              </motion.div>

            )
          )
        }

      </motion.div>

    )
  }

  {/* NO RESULTS */}
  {
    search.trim() &&
    suggestions.length ===
      0 &&
    !searchLoading && (

      <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-5 z-50 text-center">

        <p className="text-gray-500">
          No salons found
        </p>

      </div>

    )
  }

</div>

</section>

      {/* FEATURED */}
      <section className="px-4">

        <motion.div
          key={activeSlide}
          initial={{
            opacity: 0,
            x: 40,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          className="h-40 rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white p-6 shadow-xl flex flex-col justify-center"
        >

          <h2 className="text-3xl font-bold">
            {
              featured[
                activeSlide
              ].title
            }
          </h2>

          <p className="mt-2 text-sm">
            {
              featured[
                activeSlide
              ].subtitle
            }
          </p>

        </motion.div>

      </section>

      {/* SERVICES */}
      <section className="mt-8 px-4">

        <h2 className="text-xl font-bold mb-4">
          Services
        </h2>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {services.map((service) => (

<motion.div
  whileHover={{
    scale: 1.05,
  }}
  whileTap={{
    scale: 0.96,
  }}
  key={service}

  onClick={() =>
    handleServiceClick(service)
  }

  className="min-w-[120px] bg-white rounded-2xl p-5 text-center shadow-sm hover:shadow-md transition cursor-pointer"
>

  <div className="text-3xl">
    ✂️
  </div>

  <p className="mt-3 font-medium">
    {service}
  </p>

</motion.div>

))}

        </div>

      </section>

      {/* TOP BARBERS */}
<section className="mt-8 px-4">

<div className="flex justify-between items-center mb-4">

  <h2 className="text-2xl font-bold">
    Top Rated Barbers
  </h2>

  <button className="text-purple-600 font-medium text-sm">
    View All
  </button>

</div>

<div className="space-y-4">

  {
    topRatedBarbers.length === 0 && (

      <div className="bg-white p-6 rounded-2xl text-center text-gray-500">

        No Nearby Barbers Found

      </div>

    )
  }

  {
    topRatedBarbers.map((barber) => (

      <motion.div

        key={barber.shopId}

        whileHover={{
          scale: 1.01,
        }}

        className="bg-white p-5 rounded-2xl shadow-sm flex justify-between items-center"
      >

        <div>

          <h3 className="font-bold text-lg">
            {barber.shopName}
          </h3>

          <p className="text-gray-500 text-sm">

  ⭐ {
    Number(
      barber.rating || 0
    ).toFixed(1)
  } Rating

</p>

          <p className="text-gray-400 text-xs mt-1">
            {barber.services}
          </p>

        </div>

        <button

          onClick={() =>
            openSalonDetails(barber)
          }

          className="bg-purple-500 hover:bg-purple-600 transition text-white px-5 py-2 rounded-xl font-medium"
        >

          Book

        </button>

      </motion.div>

    ))
  }

</div>

</section>

      {/* BOTTOM NAV */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-3 z-50">

        <NavItem
          label="Home"
          icon="🏠"
          active
        />

        <NavItem
          label="Schedule"
          icon="📅"
        />

        <NavItem
          label="Saved"
          icon="❤️"
        />

<div
  onClick={() =>
    navigate("/profile")
  }
>
  <NavItem
    label="Profile"
    icon="👤"
  />
</div>

      </nav>

      <AnimatePresence>

  {
    showSalonModal &&
    selectedSalon && (

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        exit={{
          opacity: 0,
        }}
        className="fixed inset-0 bg-black/50 z-50 flex items-end"
      >

        <motion.div
          initial={{
            y: 500,
          }}
          animate={{
            y: 0,
          }}
          exit={{
            y: 500,
          }}
          className="bg-white w-full rounded-t-3xl p-6 max-h-[90vh] overflow-y-auto"
        >

          {/* SALON NAME */}
          <h2 className="text-2xl font-bold">
            {
              selectedSalon.shopName
            }
          </h2>

          {/* ADDRESS */}
          <p className="text-gray-500 mt-1">
            {
              selectedSalon.address
            }
          </p>

          {/* SERVICES */}
          <div className="mt-6">

            <h3 className="font-semibold mb-3">
              Select Service
            </h3>

            <div className="flex flex-wrap gap-3">

              {
                selectedSalon.services
                  ?.split(",")
                  .map((service) => (

                    <button
                      key={service}

                      onClick={async () => {

                        const cleanService =
                          service.trim();
                      
                        setSelectedService(
                          cleanService
                        );
                      
                        setSelectedShop(
                          selectedSalon
                        );
                      
                        setSelectedBarber(null);
                      
                        setSelectedSlot("");
                      
                        setSlots([]);
                      
                        try {
                      
                          const response =
                            await fetch(
                      
                      `${BASE_URL}/api/barbers/service?shopId=${selectedSalon.shopId}&specialization=${cleanService}`
                      
                            );
                      
                          const data =
                            await response.json();
                      
                          console.log(
                            "BARBERS:",
                            data
                          );
                      
                          setBarbers(data);
                      
                        } catch (error) {
                      
                          console.log(error);
                        }
                      }}

                      className={`px-4 py-2 rounded-xl border ${
                        selectedService === service.trim()
                          ? "bg-purple-500 text-white"
                          : "bg-white"
                      }`}
                    >
                      {service}
                    </button>

                  ))
              }

            </div>

          </div>

          {
  barbers.length > 0 && (

    <div className="mt-8">

      <h2 className="text-2xl font-bold">

        Select Barber

      </h2>

      <div className="grid grid-cols-2 gap-4 mt-5">

        {
          barbers.map(
            (barber) => (

              <div

                key={barber.id}

                onClick={() => {

                  console.log(
                    "SELECTED BARBER:",
                    barber
                  );
                
                  setSelectedBarber(barber);
                
                  setSelectedSlot("");
                
                  setSlots([]);
                }}

                className={`p-5 rounded-3xl cursor-pointer border-2

                ${
                  selectedBarber?.id ===
                  barber.id

                    ? "border-purple-600 bg-purple-50"

                    : "border-gray-200 bg-white"
                }`}
              >

                <h2 className="text-xl font-bold">

                  {barber.name}

                </h2>

                <p className="text-gray-500 mt-2">

                  {barber.specialization}

                </p>

                <p className="mt-3 text-yellow-500 font-semibold">

                  ⭐ {
                    barber.rating || 0
                  }

                </p>

              </div>
            )
          )
        }

      </div>

    </div>
  )
}

          <div className="mt-6">

<h3 className="font-semibold mb-3">
  Select Date
</h3>

<input
  type="date"
  value={selectedDate}
  onChange={async (e) => {

    const selectedDate =
      e.target.value;
  
    setSelectedDate(
      selectedDate
    );
  
    if (!selectedBarber?.id) {
  
      alert(
        "Please select barber first"
      );
  
      return;
    }
  
    try {
  
      const response =
  await fetch(

`${BASE_URL}/api/bookings/available?shopId=${selectedSalon.shopId}&barberId=${selectedBarber.id}&date=${selectedDate}`

);
console.log(
  "FETCH SLOT API:",
`${BASE_URL}/api/barber-slots/available?shopId=${selectedSalon.shopId}&barberId=${selectedBarber.id}&date=${selectedDate}`
);
  
      const data =
        await response.json();
  
      console.log(
        "SLOTS:",
        data
      );
  
      setSlots(data);
  
    } catch (error) {
  
      console.log(error);
    }
  }}
  className="w-full border rounded-xl p-4"
/>

</div>
          {/* SLOTS */}
          <div className="mt-6">

            <h3 className="font-semibold mb-3">
              Available Slots
            </h3>

            <div className="grid grid-cols-3 gap-3">

            {
  slots.length > 0 ? (

    slots.map((slot, index) => (

      <button

        key={
          slot.slotId || index
        }

        onClick={() =>
          setSelectedSlot(
            slot.slotTime || slot
          )
        }

        className={`p-3 rounded-xl border text-sm font-semibold transition

        ${
          selectedSlot ===
          (slot.slotTime || slot)

            ? "bg-green-500 text-white border-green-500"

            : "bg-white border-gray-300"
        }`}
      >

        {
          slot.slotTime || slot
        }

      </button>
    ))

  ) : (

    <div className="col-span-3 text-center text-gray-500 py-5">

      No Slots Available

    </div>
  )
}

            </div>

          </div>


          <div className="mt-6">

  <h3 className="font-semibold mb-3">
    Payment Type
  </h3>

  <div className="flex gap-3">

    <button

onClick={() => {

  console.log("ONLINE CLICKED");

  setPaymentType("ONLINE");
}}

      className={`flex-1 p-4 rounded-xl ${
        paymentType === "ONLINE"
          ? "bg-green-500 text-white"
          : "bg-gray-100"
      }`}
    >

      Pay Now

    </button>

    <button

onClick={() => {

  console.log("COD CLICKED");

  setPaymentType("COD");
}}

      className={`flex-1 p-4 rounded-xl ${
        paymentType === "COD"
          ? "bg-purple-500 text-white"
          : "bg-gray-100"
      }`}
    >

      Pay After Service

    </button>

  </div>

</div>
<p className="mt-4 font-bold text-lg">

  Payment Type Selected:
  {paymentType}

</p>

          {/* BOOK BUTTON */}
          <button
            onClick={
              createBooking
            }

            disabled={
              !selectedService ||
              !selectedBarber ||
              !selectedDate
            }

            className="w-full mt-8 bg-purple-500 disabled:bg-gray-300 text-white py-4 rounded-2xl font-semibold"
          >
            {
  bookingLoading
    ? "Processing..."
    : "Request Booking"
}
          </button>
          {/* DATE
          {/* CLOSE */}
          <button
            onClick={() =>
              setShowSalonModal(
                false
              )
            }
            className="w-full mt-3 border py-4 rounded-2xl"
          >
            Close
          </button>

        </motion.div>

      </motion.div>

    )
    
  }

</AnimatePresence>

    </div>
  );
}

function NavItem({
  label,
  icon,
  active,
}) {

  return (

    <motion.button
      whileTap={{
        scale: 0.9,
      }}
      className={`flex flex-col items-center ${
        active
          ? "text-purple-600"
          : "text-gray-400"
      }`}
    >

      <span className="text-xl">
        {icon}
      </span>

      <span className="text-xs font-medium">
        {label}
      </span>

    </motion.button>
  );
}