import React,
{
  useEffect,
  useState
} from "react";

import {
  motion
} from "framer-motion";

const API_BASE =
  "http://localhost:8081";

export default function CustomerProfile() {

  const [bookings, setBookings] =
    useState([]);

  const [profile, setProfile] =
    useState(null);
  const [userAverageRating,
      setUserAverageRating] =
      useState(0);  
  const [selectedBooking, setSelectedBooking] =
    useState(null);  
  const [shopRating, setShopRating] =
    useState("");
    
  const [barberRating, setBarberRating] =
    useState("");
    
  const [review, setReview] =
    useState("");  

// Fetch Otp
  const fetchOtp = async (bookingId) => {

      try {
    
        const response = await fetch(
          `${API_BASE}/api/bookings/${bookingId}/otp`
        );
    
        const data = await response.json();
    
        console.log(data);
    
        setSelectedBooking(data);
    
      } catch (error) {
    
        console.log(error);
      }
    };  

  // FETCH PROFILE
  const fetchProfile =
    async () => {

      try {

        const email =
          localStorage.getItem(
            "emailId"
          );

        const response =
          await fetch(

            `${API_BASE}/role/profile?emailId=${email}`

          );

        const data =
          await response.json();

        console.log(data);

        setProfile(data);
        fetchUserRating(
          data.userId
        );

      } catch (error) {

        console.log(error);
      }
    };



    const submitRating = async (
      booking
    ) => {
    
      try {
    
        const response =
          await fetch(
    
            `${API_BASE}/api/ratings`,
    
            {
              method: "POST",
    
              headers: {
                "Content-Type":
                "application/json"
              },
    
              body: JSON.stringify({
    
                bookingId:
                  booking.bookingId,
    
                userId:
                  booking.userId,
    
                customerName:
                  booking.customerName,
    
                shopId:
                  booking.shopId,
    
                shopName:
                  booking.shopName,
    
                barberId: 101,
    
                barberName: "Rahul",
    
                shopRating:
                  parseFloat(shopRating),
    
                barberRating:
                  parseFloat(barberRating),
    
                review,
    
                ratedBy: "USER"
              })
            }
          );
    
        if (response.ok) {
    
          alert(
            "Rating Submitted Successfully"
          );
    
          setShopRating("");
          setBarberRating("");
          setReview("");
        }
    
      } catch (error) {
    
        console.log(error);
      }
    };  

  // FETCH PAST ORDERS
  const fetchBookings =
    async () => {

      try {

        const email =
          localStorage.getItem(
            "emailId"
          );

        const response =
          await fetch(

            `${API_BASE}/api/bookings/customer?email=${email}`

          );

        const data =
          await response.json();

        console.log(data);

        setBookings(data);

      } catch (error) {

        console.log(error);
      }
    };
    const fetchUserRating =
    async (userId) => {
    
      try {
    
        const response =
          await fetch(
    
    `${API_BASE}/api/ratings/user-average?userId=${userId}`
    
          );
    
        const data =
          await response.json();
    
        console.log(data);
    
        setUserAverageRating(data);
    
      } catch (error) {
    
        console.log(error);
      }
    };  



  useEffect(() => {

    fetchProfile();

    fetchBookings();

  }, []);

  return (

    <div className="min-h-screen bg-gray-100 pb-20">

      {/* HEADER */}

      <div className="bg-purple-600 text-white p-6 rounded-b-3xl">

        <div className="flex items-center gap-4">

          <div className="w-20 h-20 rounded-full bg-white text-purple-700 flex items-center justify-center text-3xl font-bold">

            {
              profile?.userName
                ?.charAt(0)
            }

          </div>

          <div>

            <h1 className="text-3xl font-bold">

              {profile?.userName}

            </h1>

            <p className="mt-1">

              {profile?.emailId}

            </p>

          </div>

        </div>

      </div>

      {/* USER DETAILS */}

      <section className="p-4">

        <div className="bg-white rounded-3xl p-5 shadow-sm">

          <h2 className="text-2xl font-bold mb-5">

            Personal Details

          </h2>

          <div className="space-y-4">

            <div>

              <p className="text-gray-500">
                Mobile Number
              </p>

              <p className="font-semibold">
                {profile?.mobileNumber || "N/A"}
              </p>

            </div>

            <div>

              <p className="text-gray-500">
                Alternate Phone
              </p>

              <p className="font-semibold">
                9876543210
              </p>

            </div>

            <div>

              <p className="text-gray-500">
                Current Address
              </p>

              <p className="font-semibold">
                Bangalore, India
              </p>

            </div>

            <div>

              <p className="text-gray-500">
                Customer Rating
              </p>

              <p className="font-semibold text-green-600">

  ⭐ {
    profile?.averageRating
      ? Number(
          profile.averageRating
        ).toFixed(2)
      : "0.0"
  }

</p>

            </div>

          </div>

        </div>

      </section>

      {/* PAST ORDERS */}

      <section className="px-4 mt-4">

        <h2 className="text-2xl font-bold mb-4">

          Past Orders

        </h2>

        <div className="space-y-4">

        {bookings.map((booking) => (

<motion.div

  key={booking.bookingId}

  whileHover={{
    scale: 1.01
  }}

  className="bg-white rounded-3xl p-5 shadow-sm"
>

  {/* TOP */}

  <div className="flex justify-between items-start">

    <div>

      <h3 className="text-2xl font-bold">

        {booking.shopName}

      </h3>

      <p className="text-gray-500 mt-1">

        {booking.serviceType}

      </p>

    </div>

    <span
      className={`px-4 py-2 rounded-xl text-white text-sm font-semibold

      ${
        booking.status === "ACCEPTED"

          ? "bg-green-600"

          : booking.status === "REJECTED"

          ? "bg-red-600"

          : "bg-yellow-500"
      }`}
    >

      {booking.status}

    </span>

  </div>

  {/* DETAILS */}

  <div className="mt-5 grid grid-cols-2 gap-4">

    <div>

      <p className="text-gray-400 text-sm">
        Booking Date
      </p>

      <p className="font-semibold">
        {booking.bookingDate}
      </p>

    </div>

    <div>

      <p className="text-gray-400 text-sm">
        Slot
      </p>

      <p className="font-semibold">
        {booking.selectedSlot}
      </p>

    </div>

    <div>

      <p className="text-gray-400 text-sm">
        Service Type
      </p>

      <p className="font-semibold">
        {booking.serviceType}
      </p>

    </div>

    <div>

      <p className="text-gray-400 text-sm">
        Order ID
      </p>

      <p className="font-semibold">
        #{booking.bookingId}
        <button

  onClick={() =>
    fetchOtp(
      booking.bookingId
    )
  }

  className="mt-5 bg-purple-600 text-white px-5 py-3 rounded-2xl w-full"
>

  View Service OTP

</button>
      </p>

    </div>

  </div>

</motion.div>

))}

        </div>

      </section>
  {/* OTP MODAL */}

{/* OTP MODAL */}

{
  selectedBooking && (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white w-[420px] rounded-3xl p-8">

        <h1 className="text-4xl font-bold text-center">

          Service OTP

        </h1>

        {/* START OTP */}

        {
          selectedBooking.startOtp && (

            <div className="mt-8 text-center">

              <p className="text-gray-500">

                Share this OTP before service starts

              </p>

              <h1 className="text-6xl font-bold text-purple-700 mt-5 tracking-widest">

                {selectedBooking.startOtp}

              </h1>

              {
                selectedBooking.startOtpVerified ? (

                  <p className="mt-4 text-green-600 font-semibold">

                    Start OTP Verified

                  </p>

                ) : (

                  <p className="mt-4 text-yellow-600 font-semibold">

                    Waiting For Verification

                  </p>

                )
              }

            </div>
          )
        }

        {/* END OTP */}

        {
          selectedBooking.startOtpVerified &&
          selectedBooking.endOtp && (

            <div className="mt-12 text-center border-t pt-8">

              <p className="text-gray-500">

                Share this OTP after service completion

              </p>

              <h1 className="text-6xl font-bold text-green-700 mt-5 tracking-widest">

                {selectedBooking.endOtp}

              </h1>

              {
                selectedBooking.endOtpVerified ? (

                  <p className="mt-4 text-green-600 font-semibold">

                    End OTP Verified

                  </p>

                ) : (

                  <p className="mt-4 text-blue-600 font-semibold">

                    Waiting For Completion

                  </p>

                )
              }

            </div>
          )
        }

        {/* COMPLETED */}

        {
          selectedBooking.serviceCompleted && (

            <div className="mt-10 text-center border-t pt-8">

              <h2 className="text-3xl font-bold text-green-600">

                Service Completed

              </h2>

              <p className="mt-4 text-gray-500">

                Total Service Duration

              </p>

              <p className="text-4xl font-bold mt-2">

                {selectedBooking.totalServiceMinutes || 0} mins

              </p>
              {/* RATING SECTION */}

<div className="mt-10 border-t pt-8">

<h2 className="text-3xl font-bold text-center">

  Rate Your Experience

</h2>

{/* SHOP RATING */}

<input

  type="number"

  min="1"

  max="5"

  step="0.1"

  placeholder="Shop Rating (1-5)"

  value={shopRating}

  onChange={(e) =>
    setShopRating(
      e.target.value
    )
  }

  className="w-full border p-4 rounded-2xl mt-6"
/>

{/* BARBER RATING */}

<input

  type="number"

  min="1"

  max="5"

  step="0.1"

  placeholder="Barber Rating (1-5)"

  value={barberRating}

  onChange={(e) =>
    setBarberRating(
      e.target.value
    )
  }

  className="w-full border p-4 rounded-2xl mt-4"
/>

{/* REVIEW */}

<textarea

  placeholder="Write Review"

  value={review}

  onChange={(e) =>
    setReview(
      e.target.value
    )
  }

  className="w-full border p-4 rounded-2xl mt-4"
/>

{/* BUTTON */}

<button

  onClick={() =>
    submitRating(
      selectedBooking
    )
  }

  className="w-full bg-purple-600 text-white py-4 rounded-2xl mt-5"
>

  Submit Rating

</button>

</div>

            </div>
          )
        }

        <button

          onClick={() =>
            setSelectedBooking(null)
          }

          className="w-full mt-10 border py-4 rounded-2xl hover:bg-gray-100"
        >

          Close

        </button>

      </div>

    </div>
  )
} 

      {/* PAYMENT HISTORY */}

      <section className="px-4 mt-6">

        <div className="bg-white rounded-3xl p-5 shadow-sm">

          <h2 className="text-2xl font-bold mb-5">

            Payment Summary

          </h2>

          <div className="flex justify-between">

            <div>

              <p className="text-gray-500">
                Total Spent
              </p>

              <p className="text-3xl font-bold text-purple-700">

                ₹ 4,850

              </p>

            </div>

            <div>

              <p className="text-gray-500">
                Total Orders
              </p>

              <p className="text-3xl font-bold">

                {bookings.length}

              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
