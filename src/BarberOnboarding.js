import React, { useState } from "react";
import { motion } from "framer-motion";

export default function AdminHome() {
  const [shop, setShop] = useState({
    name: "Khalid Barber Studio",
    address: "HSR Layout, Bangalore",
    phone: "9876543210",
    shopPhoto: null,
    ownerPhoto: null,
  });

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setShop({ ...shop, [name]: files[0] });
  };

  const removePhoto = (type) => {
    setShop({ ...shop, [type]: null });
  };

  return (
    <div className="min-h-screen barber-bg p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-extrabold text-white drop-shadow-xl">
          💈 Barber Admin Dashboard
        </h1>
        <p className="text-white/80 mt-2">
          Manage your shop like a pro ✂️
        </p>
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto bg-black/40 backdrop-blur-xl rounded-3xl p-8 border border-white/20"
      >
        {/* Photos Section */}
        <div className="grid md:grid-cols-2 gap-10 mb-10">
          {/* Shop Photo */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: 1 }}
            className="text-center"
          >
            <h2 className="text-xl font-bold text-white mb-4">🏪 Shop Photo</h2>

            <motion.div
              whileHover={{ boxShadow: "0 0 40px #ec4899" }}
              className="w-full h-52 rounded-2xl bg-white/10 flex items-center justify-center overflow-hidden neon-glow"
            >
              {shop.shopPhoto ? (
                <img
                  src={URL.createObjectURL(shop.shopPhoto)}
                  alt="Shop"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white/60">Upload Shop Image</span>
              )}
            </motion.div>

            <input
              type="file"
              name="shopPhoto"
              onChange={handleFileChange}
              className="mt-4 text-white"
            />

            {shop.shopPhoto && (
              <button
                onClick={() => removePhoto("shopPhoto")}
                className="mt-2 text-pink-400 hover:underline"
              >
                Remove
              </button>
            )}
          </motion.div>

          {/* Owner Photo */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: -1 }}
            className="text-center"
          >
            <h2 className="text-xl font-bold text-white mb-4">👤 Admin Photo</h2>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="w-40 h-40 mx-auto rounded-full bg-white/10 flex items-center justify-center neon-glow overflow-hidden"
            >
              {shop.ownerPhoto ? (
                <img
                  src={URL.createObjectURL(shop.ownerPhoto)}
                  alt="Owner"
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <span className="text-white/60 text-sm">Upload Photo</span>
              )}
            </motion.div>

            <input
              type="file"
              name="ownerPhoto"
              onChange={handleFileChange}
              className="mt-4 text-white"
            />

            {shop.ownerPhoto && (
              <button
                onClick={() => removePhoto("ownerPhoto")}
                className="mt-2 text-pink-400 hover:underline"
              >
                Remove
              </button>
            )}
          </motion.div>
        </div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-3 gap-4 mb-8"
        >
          <input
            value={shop.name}
            onChange={(e) => setShop({ ...shop, name: e.target.value })}
            className="bg-white/20 text-white placeholder-white/60 p-3 rounded-xl outline-none focus:ring-4 focus:ring-pink-400/50"
            placeholder="Shop Name"
          />
          <input
            value={shop.address}
            onChange={(e) => setShop({ ...shop, address: e.target.value })}
            className="bg-white/20 text-white p-3 rounded-xl outline-none focus:ring-4 focus:ring-purple-400/50"
            placeholder="Address"
          />
          <input
            value={shop.phone}
            onChange={(e) => setShop({ ...shop, phone: e.target.value })}
            className="bg-white/20 text-white p-3 rounded-xl outline-none focus:ring-4 focus:ring-cyan-400/50"
            placeholder="Phone"
          />
        </motion.div>

        {/* Save Button */}
        <motion.button
          whileHover={{ scale: 1.08, boxShadow: "0 0 30px #06b6d4" }}
          whileTap={{ scale: 0.95 }}
          className="w-full py-4 rounded-2xl font-bold text-lg text-white bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500"
        >
          💾 Save Changes
        </motion.button>
      </motion.div>
    </div>
  );
}
