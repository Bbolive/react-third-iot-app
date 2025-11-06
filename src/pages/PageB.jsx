import React from 'react'
import { useNavigate } from 'react-router-dom'
import Headeriot from '../components/Headeriot.jsx'
import Footeriot from '../components/Footeriot.jsx'
import Navbar from '../components/Navbar.jsx'
import bmi from '../assets/bmi.png'

export default function PageB() {
  const navigate = useNavigate(); // ✅ ใช้สำหรับเปลี่ยนหน้า

  // ฟังก์ชันเมื่อกดปุ่ม "กลับหน้าหลัก"
  const handleGoHome = () => {
    navigate('/pageA'); // ✅ กลับไปหน้า PageA (หรือ '/' ก็ได้)
  };

  return (
    <div>
      <Navbar />
      <Headeriot wow=" Welcome To" woo=" PageB" />
      {/* ---------------------------------------- */}

      <div className='w-7/10 border border-gray-300 p-7 mx-auto
      rounded-lg shadow-x1'>
        <h1 className='text-center text-2xl font-bold'>
          BMI Calculator
        </h1>
        <h3 className='text-center text-gray-500 mt-5'>
          คำนวณ BMI
        </h3>
        <img src={bmi} alt="Money picture" className='w-30 mx-auto mt-5' />
        <h3 className='mt-5'>
          ป้อนน้ำหนัก (กิโลกรัม)
        </h3>
        <input type="text" placeholder='เช่น 65' className='p-2 border border-gray-300 rounnded w-full mt-2' />

        <h3 className='mt-5'>
          ป้อนส่วนสูง (เซนติเมตร)
        </h3>
        <input type="text" placeholder='เช่น 170' className='p-2 border border-gray-300 rounnded w-full mt-2' />


        <button className='p-3 bg-blue-500 hover:border-blue-700 mt-3 rounded-lg w-full text-white cursor-pointer'>
          คำนวณ BMI
        </button>
        <button className='p-3 bg-gray-300 hover:border-red-50-700 mt-3 rounded-lg w-full cursor-pointer'>
          รีเซ็ต
        </button>


        <div className='flex justify-center items-center gap-5 mt-3'>
          ค่า BMI ที่คำนวณได้ :
          <span className='text-xl text-blue-500 font-bold'>0.00</span>
        </div>

        {/* ✅ ปุ่มกลับหน้าหลัก */}
        <button
          onClick={handleGoHome}
          className='mt-3 p-3 bg-gray-300 hover:bg-gray-400 rounded-lg w-full cursor-pointer'
        >
          กลับหน้าหลัก
        </button>
      </div>

      {/* --------------------------------------------------------- */}
      <Footeriot />
    </div>
  )
}

