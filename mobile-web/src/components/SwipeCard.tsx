import React from 'react'

export default function SwipeCard({ name, age, bio }: { name: string; age?: number; bio?: string }) {
  return (
    <div className="w-72 h-96 bg-gradient-to-b from-pink-200 to-pink-50 rounded-lg overflow-hidden shadow-lg p-4">
      <div className="text-lg font-bold">{name}, {age}</div>
      <p className="mt-2 text-sm text-gray-700">{bio}</p>
    </div>
  )
}
