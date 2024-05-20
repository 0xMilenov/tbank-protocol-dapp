"use client"

import Image from "next/image"
import loader from "@/assets/loader.webp"
import { motion } from "framer-motion"

export default function Spinner() {
  return (
    <div className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, repeatType: "loop" }}
        layout
        className=""
      >
        <Image
          src={loader}
          alt=""
          className="
				grayscale
				"
        />
      </motion.div>
    </div>
  )
}
