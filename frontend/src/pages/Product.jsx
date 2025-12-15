import React, {useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext.jsx';

const Product = () => {

  const {id} = useParams();
  const {products}=useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [img, setImg] = useState('');

  const fetchProductData = async ()=>{
    products.map((item)=>{
      if(item._id===id){
        setProductData(item);
        setImg(item.image[0]);
        console.log(item);  
        return null;
      }
    })
  }

  useEffect(()=>{
    fetchProductData();
  },[id])

  return productData?(
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>
      <div className='flex gap-12 sm:gap:12 flex-col sm:flex-row'>
          <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
            <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal w-[18.7%] sm:w-auto h-[400px] sm:w-full'>
              {
                productData.image.map((item,index)=>(
                  <img src={item} key={index} alt="" className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer hover:opacity-70' onClick={()=>setImg(item)} />
                ))
              }
            </div>
          </div>
      </div>
    </div>
  ): <div className='opacity-0'></div>
}

export default Product