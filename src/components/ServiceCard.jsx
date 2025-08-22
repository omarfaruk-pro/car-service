import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { FaArrowRight } from "react-icons/fa";


export default function ServiceCard({item}) {
  return (
    <div className='h-full flex flex-col items-start'>
        <div className='w-full h-70 relative'>
            <Image src={item.img} alt={item.title} fill className='object-cover'></Image>
        </div>
        <h3 className='text-xl font-bold'>{item.title}</h3>
        <p>Price: ${item.price}</p>
        <Link href={`/services/${item._id}`} className='btn btn-primary mt-auto'>View Details <FaArrowRight /></Link>
    </div>
  )
}
