import React from 'react'
import { useNavigate } from 'react-router-dom'
import Headeriot from '../components/Headeriot.jsx'
import Footeriot from '../components/Footeriot.jsx'
import Navbar from '../components/Navbar.jsx'
import weighscale from '../assets/weighscale.png'

export default function PageC() {
  const navigate = useNavigate(); // ✅ ใช้สำหรับเปลี่ยนหน้า

  // ฟังก์ชันเมื่อกดปุ่ม "กลับหน้าหลัก"
  const handleGoHome = () => {
    navigate('/pageA'); // ✅ กลับไปหน้า PageA (หรือ '/' ก็ได้)
  };

  return (
    <div>
      <Navbar />
      <Headeriot wow=" Welcome To" woo=" PageC" />

      {/* ---------------------------------------- */}
      <div className='w-7/10 border border-gray-300 p-7 mx-auto rounded-lg shadow-xl'>
        <h1 className='text-center text-2xl font-bold'>
          BMR Calculator
        </h1>
        <h3 className='text-center text-gray-500 mt-5'>
          คำนวณ BMR
        </h3>

        <img src={weighscale} alt="Weighscale picture" className='w-30 mx-auto mt-5' />

        {/* น้ำหนัก */}
        <h3 className='mt-5'>
          ป้อนน้ำหนัก (กิโลกรัม)
        </h3>
        <input type="text" className='p-2 border border-gray-300 rounded w-full mt-2' />

        {/* ส่วนสูง */}
        <h3 className='mt-5'>
          ป้อนส่วนสูง (เซนติเมตร)
        </h3>
        <input type="text" className='p-2 border border-gray-300 rounded w-full mt-2' />

        {/* อายุ */}
        <h3 className='mt-5'>
          ป้อนอายุ (ปี)
        </h3>
        <input type="text" className='p-2 border border-gray-300 rounded w-full mt-2 mb-2' />

        {/* 🔹 ช่องเลือกเพศ (radio buttons) */}
        <h3 className='mt-5'>
          เพศ
        </h3>

        <label className='flex items-center gap-2 cursor-pointer'>
          <input
            type="radio"
            name="gender"
            value="male"
            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
          />
          <span>ชาย</span>
        </label>

        <label className='flex items-center gap-2 cursor-pointer'>
          <input
            type="radio"
            name="gender"
            value="female"
            className="w-4 h-4 text-pink-600 border-gray-300 focus:ring-pink-500"
          />
          <span>หญิง</span>
        </label>


        {/* ปุ่ม */}
        <div className='flex mt-5'>
          <button className='p-3 bg-blue-500 hover:bg-blue-700 mr-2 rounded-lg w-full text-white cursor-pointer'>
            คำนวณ BMR
          </button>
          <button className='p-3 bg-gray-300 hover:bg-gray-400 ml-2 rounded-lg w-full cursor-pointer'>
            รีเซ็ต
          </button>
        </div>

        {/* ผลลัพธ์ */}
        <div className='flex justify-center items-center gap-5 mt-3 mb-3'>
          ค่า BMR ที่คำนวณได้ :
          <span className='text-xl  text-blue-500 font-bold'>0.00</span>
        </div>

        {/* ✅ ปุ่มกลับหน้าหลัก */}
        <button
          onClick={handleGoHome}
          className='p-3 bg-gray-300 hover:bg-gray-400 rounded-lg w-full cursor-pointer'
        >
          กลับหน้าหลัก
        </button>
      </div>

      {/* --------------------------------------------------------- */}
      <Footeriot />
    </div>
  )
}
