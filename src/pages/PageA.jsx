import React from 'react'
import Headeriot from '../components/Headeriot.jsx'
import Footeriot from '../components/Footeriot.jsx'
import Navbar from '../components/Navbar.jsx'
import money from '../assets/money.png'

export default function PageA() {
  return (
    <div>
      <Navbar />
      <Headeriot wow=" Welcome To" woo=" PageA" />
      {/* ---------------------------------------- */}

      <div className='w-7/10 border border-gray-300 p-7 mx-auto
      rounded-lg shadow-x1'>
        <h1 className='text-center text-2xl font-bold'>
          Money Share
        </h1>
        <img src={money} alt="Money picture" className='w-30 mx-auto mt-5' />
        <h3 className='mt-5'>
          ป้อนจำนวนเงิน (บาท)
        </h3>
        <input type="text" placeholder='ป้อนจำนวนเงิน' className='p-2 border border-gray-300 rounnded w-full mt-2' />

        <h3 className=' mt-5'>
          ป้อนจำนวนคน (คน)
        </h3>
        <input type="text" placeholder='ป้อนจำนวนคน' className='p-2 border border-gray-300 rounnded w-full mt-2' />

        <div className='flex mt-5'>
          <button className='p-3 bg-blue-500 hover:border-blue-700 mr-2 rounded-lg w-full text-white cursor-pointer'>
            calculate
          </button>
          <button className='p-3 bg-red-500 hover:border-red-50-700 ml-2 rounded-lg w-full text-white cursor-pointer'>
            Cancel
          </button>
        </div>

        <div className='text-xl flex justify-center items-center gap-5 mt-5'>
          total
          <span className='text-3xl text-red-500 font-bold'>0.00</span>
        </div>
      </div>

      {/* --------------------------------------------------------- */}
      <Footeriot />
    </div>
  )
}

