import React, {
    useEffect,
    useState,
  } from "react";
  
  import axios from "axios";
  
  import {
    motion,
  } from "framer-motion";
  
  const BASE_URL =
    "http://localhost:8081";
  
  export default function
  SalonAdminDashboard() {
  
    const [bookings, setBookings] =
      useState([]);
  
    const [loading, setLoading] =
      useState(true);
  
    const shopId =
      localStorage.getItem(
        "shopId"
      );
  
    useEffect(() => {
  
      fetchBookings();
  
    }, []);
  
    // FETCH BOOKINGS
    const fetchBookings =
      async () => {
  
        try {
  
          const response =
            await axios.get(
              `${BASE_URL}/api/bookings/shop`,
              {
                params: {
                  shopId,
                },
              }
            );
  
          setBookings(
            response.data
          );
  
        } catch (error) {
  
          console.error(error);
  
        } finally {
  
          setLoading(false);
        }
      };
  
    // APPROVE
    const approveBooking =
      async (bookingId) => {
  
        try {
  
          await axios.put(
            `${BASE_URL}/api/bookings/${bookingId}/approve`
          );
  
          fetchBookings();
  
        } catch (error) {
  
          console.error(error);
        }
      };
  
    // REJECT
    const rejectBooking =
      async (bookingId) => {
  
        try {
  
          await axios.put(
            `${BASE_URL}/api/bookings/${bookingId}/reject`
          );
  
          fetchBookings();
  
        } catch (error) {
  
          console.error(error);
        }
      };
  
    return (
  
      <div className="min-h-screen bg-gray-100 p-5">
  
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
  
          <div>
  
            <h1 className="text-3xl font-bold">
              Salon Admin
            </h1>
  
            <p className="text-gray-500">
              Manage booking requests
            </p>
  
          </div>
  
        </div>
  
        {/* LOADING */}
        {
          loading ? (
  
            <div className="text-center mt-20">
              Loading...
            </div>
  
          ) : (
  
            <div className="space-y-4">
  
              {
                bookings.map(
                  (booking) => (
  
                    <motion.div
                      key={
                        booking.bookingId
                      }
  
                      whileHover={{
                        scale: 1.01,
                      }}
  
                      className="bg-white rounded-2xl p-5 shadow-sm"
                    >
  
                      {/* CUSTOMER */}
                      <div className="flex justify-between">
  
                        <div>
  
                          <h2 className="font-bold text-lg">
                            {
                              booking.customerName
                            }
                          </h2>
  
                          <p className="text-gray-500 text-sm">
                            {
                              booking.customerEmail
                            }
                          </p>
  
                        </div>
  
                        <div>
  
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            booking.status ===
                            "PENDING"
                              ? "bg-yellow-100 text-yellow-700"
                              : booking.status ===
                                "APPROVED"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}>
  
                            {
                              booking.status
                            }
  
                          </span>
  
                        </div>
  
                      </div>
  
                      {/* DETAILS */}
                      <div className="mt-4 grid grid-cols-2 gap-4">
  
                        <div>
  
                          <p className="text-gray-400 text-xs">
                            Service
                          </p>
  
                          <p className="font-medium">
                            {
                              booking.serviceType
                            }
                          </p>
  
                        </div>
  
                        <div>
  
                          <p className="text-gray-400 text-xs">
                            Slot
                          </p>
  
                          <p className="font-medium">
                            {
                              booking.selectedSlot
                            }
                          </p>
  
                        </div>
  
                      </div>
  
                      {/* ACTIONS */}
                      {
                        booking.status ===
                        "PENDING" && (
  
                          <div className="flex gap-3 mt-5">
  
                            <button
                              onClick={() =>
                                approveBooking(
                                  booking.bookingId
                                )
                              }
  
                              className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold"
                            >
                              Approve
                            </button>
  
                            <button
                              onClick={() =>
                                rejectBooking(
                                  booking.bookingId
                                )
                              }
  
                              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold"
                            >
                              Reject
                            </button>
  
                          </div>
  
                        )
                      }
  
                    </motion.div>
  
                  )
                )
              }
  
            </div>
  
          )
        }
  
      </div>
    );
  }