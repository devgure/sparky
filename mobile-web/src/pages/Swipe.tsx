import React from 'react'
import SwipeCard from '../components/SwipeCard'

export default function Swipe() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <SwipeCard name="Ava" age={26} bio="Loves hiking and coffee." />
    </div>
  )
}
