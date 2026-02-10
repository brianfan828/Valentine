"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ValentinePage() {
  const [accepted, setAccepted] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noScale, setNoScale] = useState(1);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(() => {
        // Autoplay might be blocked until user interaction
      });
    }
  }, []);

  const moveNoButton = () => {
    const x = Math.floor(Math.random() * 250 - 125);
    const y = Math.floor(Math.random() * 250 - 125);
    setNoPosition({ x, y });
    setNoScale((prev) => Math.max(prev - 0.1, 0.4));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-200 to-orange-100 flex items-center justify-center relative overflow-hidden">
      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/cant-take-my-eyes-off-you.mp3"
        loop
      />

      {/* Floating Kumquat Trees */}
      <motion.img
        src="/kumquat-tree.png"
        alt="Kumquat Tree"
        className="absolute top-10 left-10 w-32"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
      />

      <motion.img
        src="/kumquat-tree.png"
        alt="Kumquat Tree"
        className="absolute bottom-10 right-10 w-40"
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      />

      {/* Floating Capybaras */}
      <motion.img
        src="/capybara.png"
        alt="Capybara"
        className="absolute top-1/3 right-1/4 w-36"
        animate={{ rotate: [0, 8, -8, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      />

      <motion.img
        src="/capybara.png"
        alt="Capybara"
        className="absolute bottom-1/4 left-1/4 w-28"
        animate={{ y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
      />

      <Card className="w-full max-w-xl text-center shadow-2xl rounded-2xl bg-white/90 backdrop-blur p-8">
        <CardContent className="space-y-6">
          {!accepted ? (
            <>
              <motion.h1
                className="text-4xl font-bold text-pink-600"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                Ngoc Nguyen, Will You Be My Valentine?
              </motion.h1>

              <p className="text-lg text-gray-700">
                I promise unlimited snacks, dramatic compliments, and at least 3 capybara-themed selfies.
              </p>

              <div className="relative flex justify-center gap-6 pt-4">
                <Button
                  className="text-lg px-8 py-6 rounded-2xl shadow-lg"
                  onClick={() => {
                    setAccepted(true);
                    if (audioRef.current) audioRef.current.play();
                  }}
                >
                  YES 💘
                </Button>

                <motion.div
                  animate={{ x: noPosition.x, y: noPosition.y, scale: noScale }}
                  transition={{ type: "spring", stiffness: 200 }}
                  onMouseEnter={moveNoButton}
                >
                  <Button
                    variant="outline"
                    className="text-lg px-8 py-6 rounded-2xl"
                  >
                    No
                  </Button>
                </motion.div>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="space-y-4"
            >
              <h2 className="text-3xl font-bold text-pink-600">
                You said YES!!!
              </h2>
              <p className="text-lg text-gray-700">
                The kumquat trees are blooming. The capybaras approve.
                Our love story has officially begun.
              </p>

              <div className="flex justify-center gap-4 pt-4">
                <img src="/kumquat-tree.png" className="w-20" alt="Kumquat" />
                <img src="/capybara.png" className="w-20" alt="Capybara" />
                <img src="/kumquat-tree.png" className="w-20" alt="Kumquat" />
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

