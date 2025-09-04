import React from 'react'

export default function Ex05() {
  return (
    <div className="flex justify-center items-center min-h-[350px]">
      <div
        className="relative bg-blue-100 rounded-xl p-8"
        style={{ width: 350, height: 250 }}
      >
        <div className="relative bg-sky-200 w-[260px] h-[160px] mx-auto p-4 text-xl font-semibold text-sky-800">
          Relative parent
          <div className="absolute left-4 bottom-4 bg-sky-500 text-white px-5 py-2 rounded-lg shadow-lg text-lg font-semibold">
            Absolute child
          </div>
        </div>
      </div>
    </div>
  )
}
