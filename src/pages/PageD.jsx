import React from 'react'
import { useNavigate } from 'react-router-dom'
import Headeriot from '../components/Headeriot.jsx'
import Footeriot from '../components/Footeriot.jsx'
import Navbar from '../components/Navbar.jsx'
import installment from '../assets/installment.png'

export default function PageD() {
  const navigate = useNavigate(); // ✅ ใช้สำหรับเปลี่ยนหน้า

  // ฟังก์ชันเมื่อกดปุ่ม "กลับหน้าหลัก"
  const handleGoHome = () => {
    navigate('/pageA'); // ✅ กลับไปหน้า PageA (หรือ '/' ก็ได้)
  };

  return (
    <div>
      <Navbar />
      <Headeriot wow=" Welcome To" woo=" PageD" />
      {/* ---------------------------------------- */}

      <div className='w-7/10 border border-gray-300 p-7 mx-auto rounded-lg shadow-x1'>
        <h1 className='text-center text-2xl font-bold'>
          Car Installment Calculator
        </h1>
        <h3 className='text-center text-gray-500 mt-5'>
          คำนวณ Car Installment
        </h3>
        <img src={installment} alt="Money picture" className='w-30 mx-auto mt-5' />

        <h3 className='mt-5'>ชื่อผู้คำนวณ</h3>
        <input type="text" className='p-2 border border-gray-300 rounded w-full mt-2' />

        <h3 className='mt-5'>ราคารถยนต์ (บาท)</h3>
        <input type="text" className='p-2 border border-gray-300 rounded w-full mt-2' />

        <h3 className='mt-5'>ดอกเบี้ยต่อปี (%)</h3>
        <input type="text" className='p-2 border border-gray-300 rounded w-full mt-2 mb-2' />

        <h3 className='mt-5'>เงินดาวน์ (%)</h3>
        <div className='flex flex-wrap items-center gap-6 mt-2'>
          {[15, 20, 25, 30, 35].map((percent) => (
            <label key={percent} className='flex items-center gap-2 cursor-pointer'>
              <input
                type="radio"
                name="downpayment"
                value={percent}
                className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span>{percent}%</span>
            </label>
          ))}
        </div>

        <h3 className='mt-5'>จำนวนเดือนที่จะผ่อน</h3>
        <select className='p-2 border border-gray-300 rounded w-full mt-2'>
          <option value="">-- เลือกจำนวนเดือน --</option>
          {[3, 6, 9, 12, 24].map((m) => (
            <option key={m} value={m}>{m} เดือน</option>
          ))}
        </select>

        <div className='flex mt-5'>
          <button className='p-3 bg-blue-500 hover:border-blue-700 mr-2 rounded-lg w-full text-white cursor-pointer'>
            คำนวณ
          </button>
          <button className='p-3 bg-gray-300 hover:border-red-50-700 ml-2 rounded-lg w-full cursor-pointer'>
            ล้างข้อมูล
          </button>
        </div>

        <div className='text-xl font-bold flex justify-center items-center gap-5 mt-3 mb-3'>
          ผ่อนชำระต่อเดือน :
          <span className='text-xl font-bold'>0.00</span>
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
