import React from 'react'
import { useParams } from 'react-router-dom'

export default function Phones() {
  const params = useParams();
  console.log(" > ", params)
  return (
    <div className=' flex w-screen'>
    <div className='flex flex-col justify-items-start w-[25%]'>
      <h1 className='font-bold pt-4'>Details & Discount</h1>
      <p className='text-base pb-4'>Great Summer Sale</p>
      <h1 className='font-bold'>Delivery Day</h1>
       <div className='flex'>
        <input type="checkbox" />Get it Today
       </div>
       <div className='flex'>
        <input type="checkbox" />Get it by Tomorrow
       </div>
       <div className='flex pb-4'>
        <input type="checkbox" />Get it in 2 Days
       </div>

      <h1 className='font-bold'>Price</h1>
      <h1 className='font-bold pb-4'>54-127,500+</h1>
        
      <h1 className='font-bold'>Storage Capacity</h1>
        <div className='flex '>
        <input type="checkbox" />Up to 3.9 GB
        </div>
        <div className='flex '>
        <input type="checkbox" />4 GB
        </div>
        <div className='flex '>
        <input type="checkbox" />8 GB
        </div>
        <div className='flex '>
        <input type="checkbox" />16 GB
        </div>
        <div className='flex '>
        <input type="checkbox" />32 GB
        </div>
        <div className='flex '>
        <input type="checkbox" />64 GB
        </div>
        <div className='flex '>
        <div className='flex '>
        </div>
        <input type="checkbox" />256 GB
        <input type="checkbox" />128 GB
        </div>
        <div className='flex pb-4 '>
        <input type="checkbox" />512 GB & above
        </div>

      <h1 className='font-bold'>RAM Size</h1>
        <div className='flex '>
        <input type="checkbox" />Up to 3.9 GB
        </div>
        <div className='flex '>
        <input type="checkbox" />4 to 5.9 GB
        </div>
     
        <div className='flex '>
        <input type="checkbox" />6 to 7.9 GB
        </div>
        <div className='flex '>
        <input type="checkbox" />8 to 9.9 GB
        </div>
        <div className='flex pb-4'>
        <input type="checkbox" />10 GB & Above
        </div>
    </div>


    <div className='flex flex-col '>
      {
        data.map(({img,h0,l1,p1,btn,btn1,h1,p2,p3,p4,p5,btn2,a1})=>
          <div className='flex pt-20 gap-3'>
             <div className='flex bg-gray-100 gap-3 justify-center items-center'>
              <img className=" h-80 flex rounded-4xl m-4 p-12 "src={img} alt="" />
              </div>
              <div className='flex flex-col gap-2 leading-10 '>
                <p className='text-sm pt-12'>{h0}</p>
                <p className='font-semibold text-xl  '>{l1}</p>
                <p className='text-base'>{p1}</p>
                <button className='bg-pink-600 text-white font-bold w-fit pl-1 pr-1'>{btn}</button>
                 <h1 className='text-2xl font-medium'>{h1}</h1>
                 <button className=' text-white font-bold w-fit pl-1 pr-1 bg-green-600'>{btn1}</button>
                 <p className=''>{p2}</p>
                 <p className='text-lg'>{p3}</p>   
                 <p className='text-lg'>{p4}</p>   
                 <p className='text-lg'>{p5}</p>   
                 <button className='bg-amber-400 pl-1 pr-1 w-fit rounded-3xl'>{btn2}</button>
                 <a href=""className='text-sm text-blue-600 pt-3'>{a1}</a>

             </div>
             </div>


        )
      }



    </div>

    </div>
  )
}






const data = [
  {
    img:"https://m.media-amazon.com/images/I/71657TiFeHL._AC_UY327_FMwebp_QL65_.jpg",
    h0:"Sponsored",
    l1:"apple iPhone 15 (128 GB)-Black",
    p1:"5K+bought in past month",
    btn:"Great Summar Sale",
    h1:"58,999",
    p2:"save extra with No Cost EMI",
    p3:"FREE delivery Fri, 9 May",
    p4:"or Fastest delivery Wed, 7 may",
    p5:"Service: Installation",
    btn2:"Add to Cart",
    a1:"+4 other colors/Patterns"
  },
  {
    img:"https://m.media-amazon.com/images/I/61FMZ9rSZUL._AC_UY327_FMwebp_QL65_.jpg",
    h0:"Sponsored",
    l1:"iPhone 16e 128 GB: Built for Apple Intelligence, A18 Chip,Supersized Battery Life,48MP Fusion.",
    p1:"5K+bought in past month",

    h1:"57,999",
    p2:"save extra with No Cost EMI",
    p3:"FREE delivery sun, 11 May",
    p4:"or Fastest delivery Wed, 9 may",
    p5:"Service: Installation",
    btn2:"Add to Cart",
    a1:"+1 other colors/Patterns"
  },
  {
    img:"https://m.media-amazon.com/images/I/71oZ2oEeD4L._AC_UY327_FMwebp_QL65_.jpg",
    h0:"Sponsored",
    l1:"Samsung Galaxxy A55 5G (Awesome Iceblue,8GB RAM,256GB Storage)| Metal Frame | 50 MP Main Camera ...",
    p1:"5K+bought in past month",
    btn:"Great Summar Sale",
    h1:"28,999",
    btn1:"Save 1,000",
    p2:"save extra with No Cost EMI",
    p3:"FREE delivery sun, 11 May",
    p4:"or Fastest delivery Wed, 9 may",
    p5:"Service: Installation",
    btn2:"Add to Cart",
    a1:"+1 other colors/Patterns"
  },
  {
    img:"https://m.media-amazon.com/images/I/71657TiFeHL._AC_UY327_FMwebp_QL65_.jpg",
    h0:"Sponsored",
    l1:"apple iPhone 15 (128 GB)-Black",
    p1:"5K+bought in past month",
    btn:"Great Summar Sale",
    h1:"58,999",
    p2:"save extra with No Cost EMI",
    p3:"FREE delivery Fri, 9 May",
    p4:"or Fastest delivery Wed, 7 may",
    p5:"Service: Installation",
    btn2:"Add to Cart",
    a1:"+4 other colors/Patterns"
  },
]


